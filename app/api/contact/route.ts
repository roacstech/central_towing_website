import { NextResponse } from "next/server";
import {
  MailConfigurationError,
  MailDeliveryError,
  sendContactEnquiryEmail,
} from "@/lib/contactMailer";
import {
  checkRateLimit,
  createEnquiryFingerprint,
  extractClientIp,
  isDuplicateEnquiry,
  markEnquirySent,
} from "@/lib/contactRateLimit";
import { validateContactInput } from "@/lib/contactValidation";

const MAX_REQUEST_BYTES = 16 * 1024; // 16 KB cap
const MIN_HUMAN_SUBMIT_MS = 1000;

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") || "";
    if (!contentType.toLowerCase().includes("application/json")) {
      return NextResponse.json(
        {
          success: false,
          message: "Unsupported request format. Please submit JSON data.",
        },
        { status: 415 }
      );
    }

    const declaredLength = request.headers.get("content-length");
    if (declaredLength && Number(declaredLength) > MAX_REQUEST_BYTES) {
      return NextResponse.json(
        {
          success: false,
          message: "Request payload exceeds the maximum allowed size.",
        },
        { status: 413 }
      );
    }

    const rawText = await request.text();
    if (Buffer.byteLength(rawText, "utf8") > MAX_REQUEST_BYTES) {
      return NextResponse.json(
        {
          success: false,
          message: "Request payload exceeds the maximum allowed size.",
        },
        { status: 413 }
      );
    }

    let body: unknown;
    try {
      body = JSON.parse(rawText);
    } catch {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid request payload. Please try again.",
        },
        { status: 400 }
      );
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid enquiry payload.",
        },
        { status: 400 }
      );
    }

    const payloadRecord = body as Record<string, unknown>;

    // Honeypot & ultra-fast bot guard
    const honeypotValue =
      typeof payloadRecord.website === "string"
        ? payloadRecord.website.trim()
        : "";
    if (honeypotValue.length > 0) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Unable to process enquiry submission. Please call (320) 309-3361 for assistance.",
        },
        { status: 400 }
      );
    }

    if (typeof payloadRecord.formStartedAt === "number") {
      const elapsedMs = Date.now() - payloadRecord.formStartedAt;
      if (elapsedMs >= 0 && elapsedMs < MIN_HUMAN_SUBMIT_MS) {
        return NextResponse.json(
          {
            success: false,
            message: "Please take a moment to review your details and resubmit.",
          },
          { status: 400 }
        );
      }
    }

    // Per-IP rate limit
    const clientIp = extractClientIp(request);
    const rateCheck = checkRateLimit(clientIp);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Too many enquiry requests. Please wait a few minutes or call (320) 309-3361 for immediate dispatch.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(rateCheck.retryAfterSeconds),
          },
        }
      );
    }

    // Strict validation & sanitization
    const validation = validateContactInput(body);
    if (!validation.valid) {
      return NextResponse.json(
        {
          success: false,
          message: validation.message,
          fieldErrors: validation.fieldErrors,
        },
        { status: 400 }
      );
    }

    // Repeat submission dedupe
    const fingerprint = createEnquiryFingerprint(validation.data);
    if (isDuplicateEnquiry(fingerprint)) {
      return NextResponse.json(
        {
          success: false,
          message:
            "This enquiry was already submitted. If you need immediate help, please call (320) 309-3361.",
        },
        { status: 429 }
      );
    }

    await sendContactEnquiryEmail(validation.data);
    markEnquirySent(fingerprint);

    return NextResponse.json(
      {
        success: true,
        message: "Your enquiry has been submitted successfully.",
      },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof MailConfigurationError) {
      console.error("[api/contact] Mail transport configuration unavailable.");
      return NextResponse.json(
        {
          success: false,
          message:
            "Our online enquiry service is temporarily unavailable. Please call (320) 309-3361 for immediate dispatch.",
        },
        { status: 503 }
      );
    }

    if (error instanceof MailDeliveryError) {
      return NextResponse.json(
        {
          success: false,
          message:
            "We could not deliver your enquiry at this moment. Please call (320) 309-3361 directly for immediate assistance.",
        },
        { status: 502 }
      );
    }

    console.error("[api/contact] Unexpected error while handling enquiry.");
    return NextResponse.json(
      {
        success: false,
        message:
          "Something went wrong while sending your enquiry. Please call (320) 309-3361 directly.",
      },
      { status: 500 }
    );
  }
}
