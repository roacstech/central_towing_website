"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  LocateFixed,
  Send,
} from "lucide-react";
import { CENTRAL_TOWING_INFO } from "@/data/centralTowingContent";
import {
  CONTACT_SERVICE_OPTIONS,
  type ContactFieldErrors,
  type ContactFieldName,
  validateContactInput,
} from "@/lib/contactValidation";

interface ContactApiResponse {
  success?: boolean;
  message?: string;
  fieldErrors?: ContactFieldErrors;
}

export function ContactEnquiryForm({
  defaultService = "",
}: {
  defaultService?: string;
}) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [serviceRequired, setServiceRequired] = useState(defaultService);
  const [vehicleType, setVehicleType] = useState("");
  const [pickupLocation, setPickupLocation] = useState("");
  const [additionalMessage, setAdditionalMessage] = useState("");
  const [website, setWebsite] = useState("");

  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitSuccessMessage, setSubmitSuccessMessage] = useState("");

  const [locationConfirmOpen, setLocationConfirmOpen] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [locationFeedback, setLocationFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const startedAtRef = useRef<number>(0);
  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  const clearFieldError = (field: ContactFieldName) => {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const resetForm = () => {
    setFullName("");
    setPhone("");
    setEmail("");
    setServiceRequired(defaultService);
    setVehicleType("");
    setPickupLocation("");
    setAdditionalMessage("");
    setWebsite("");
    setFieldErrors({});
    setLocationConfirmOpen(false);
    setLocationFeedback(null);
  };

  const handleRequestCurrentLocation = () => {
    setLocationFeedback(null);
    setLocationConfirmOpen(true);
  };

  const handleConfirmLocationAccess = () => {
    if (typeof window === "undefined" || !("geolocation" in navigator)) {
      setLocationConfirmOpen(false);
      setLocationFeedback({
        type: "error",
        text: "Location access is not supported by your browser. Please enter your pickup address manually.",
      });
      return;
    }

    setIsLocating(true);
    setLocationFeedback(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        const coordString = `${lat.toFixed(5)}, ${lon.toFixed(5)}`;
        let formattedLocation = `Current Location (GPS: ${coordString})`;

        try {
          const controller = new AbortController();
          const timer = window.setTimeout(() => controller.abort(), 4500);
          const geoRes = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(
              lat
            )}&lon=${encodeURIComponent(lon)}&zoom=18&addressdetails=1`,
            {
              signal: controller.signal,
              headers: {
                Accept: "application/json",
              },
            }
          );
          window.clearTimeout(timer);

          if (geoRes.ok) {
            const geoData = (await geoRes.json()) as {
              display_name?: string;
              address?: {
                house_number?: string;
                road?: string;
                city?: string;
                town?: string;
                village?: string;
                state?: string;
                postcode?: string;
              };
            };

            const addr = geoData.address;
            if (addr) {
              const street = [addr.house_number, addr.road]
                .filter(Boolean)
                .join(" ");
              const locality = addr.city || addr.town || addr.village;
              const stateZip = [addr.state, addr.postcode]
                .filter(Boolean)
                .join(" ");
              const concise = [street, locality, stateZip]
                .filter(Boolean)
                .join(", ");

              if (concise) {
                formattedLocation = `${concise} (GPS: ${coordString})`.slice(
                  0,
                  200
                );
              } else if (geoData.display_name) {
                formattedLocation = geoData.display_name.slice(0, 200);
              }
            } else if (geoData.display_name) {
              formattedLocation = geoData.display_name.slice(0, 200);
            }
          }
        } catch {
          // Graceful fallback to precise GPS coordinates if reverse lookup is unavailable
        }

        setPickupLocation(formattedLocation);
        clearFieldError("pickupLocation");
        setLocationConfirmOpen(false);
        setIsLocating(false);
        setLocationFeedback({
          type: "success",
          text: "Current location added. You can refine this address or landmark if needed.",
        });
      },
      (geoError) => {
        setIsLocating(false);
        setLocationConfirmOpen(false);

        let message =
          "Could not access your current location. Please enter your pickup address manually.";
        if (geoError.code === geoError.PERMISSION_DENIED) {
          message =
            "Location permission was denied. Please allow location access in your browser settings or type your pickup location.";
        } else if (geoError.code === geoError.TIMEOUT) {
          message =
            "Location request timed out. Please try again or enter your street/highway manually.";
        }

        setLocationFeedback({
          type: "error",
          text: message,
        });
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      }
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setSubmitError("");
    setSubmitSuccessMessage("");

    const candidatePayload = {
      fullName,
      phone,
      email,
      serviceRequired,
      vehicleType,
      pickupLocation,
      additionalMessage,
    };

    const clientCheck = validateContactInput(candidatePayload);
    if (!clientCheck.valid) {
      setFieldErrors(clientCheck.fieldErrors);
      setSubmitError(clientCheck.message);
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...candidatePayload,
          website,
          formStartedAt: startedAtRef.current,
        }),
      });

      let data: ContactApiResponse | null = null;
      try {
        data = (await response.json()) as ContactApiResponse;
      } catch {
        data = null;
      }

      if (!response.ok || data?.success !== true) {
        if (data?.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setSubmitError(
          data?.message ||
            "We could not submit your enquiry right now. Please call (320) 309-3361 directly."
        );
        return;
      }

      setSubmitSuccessMessage(
        data.message || "Your enquiry has been submitted successfully."
      );
      resetForm();
      startedAtRef.current = Date.now();
    } catch {
      setSubmitError(
        "Network error while sending your enquiry. Please check your connection or call (320) 309-3361."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const getInputClass = (hasError: boolean) =>
    `mt-1.5 w-full rounded-md border bg-white px-3.5 py-2.5 text-[16px] text-[#17232C] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 sm:text-[14px] ${
      hasError
        ? "border-red-500 focus:border-red-600 focus:ring-red-500/20"
        : "border-slate-300 hover:border-slate-400 focus:border-[#2767C9] focus:ring-[#2767C9]/15"
    }`;

  return (
    <div className="flex-1 rounded-md border border-slate-200 bg-white p-5 sm:p-8">
      {submitSuccessMessage && (
        <div
          role="status"
          aria-live="polite"
          className="mb-6 rounded-md border border-emerald-200 bg-emerald-50 p-5 text-[#17232C]"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
              aria-hidden="true"
            />
            <div>
              <h3 className="text-[15.5px] font-bold text-[#17232C]">
                {submitSuccessMessage}
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-600">
                Our team at{" "}
                <span className="font-semibold text-[#17232C]">
                  {CENTRAL_TOWING_INFO.email}
                </span>{" "}
                has received your details. For urgent roadside dispatch, please
                call{" "}
                <a
                  href={CENTRAL_TOWING_INFO.phoneHref}
                  className="font-semibold text-[#2767C9] underline"
                >
                  {CENTRAL_TOWING_INFO.phoneDisplay}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      )}

      {submitError && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-md border border-red-200 bg-red-50 p-4 text-[13.5px] text-red-900"
        >
          <AlertCircle
            className="mt-0.5 h-4 w-4 shrink-0 text-red-700"
            aria-hidden="true"
          />
          <span>{submitError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* Honeypot anti-spam trap */}
        <div aria-hidden="true" className="sr-only">
          <label htmlFor="contact-website">Leave this field empty</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* Full Name (Required) */}
          <div>
            <label
              htmlFor="contact-fullName"
              className="block text-[13px] font-semibold text-[#17232C]"
            >
              Full Name <span className="text-[#F26724]">*</span>
            </label>
            <input
              id="contact-fullName"
              name="fullName"
              type="text"
              required
              autoComplete="name"
              placeholder="Your full name"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                clearFieldError("fullName");
              }}
              aria-invalid={Boolean(fieldErrors.fullName)}
              aria-describedby={
                fieldErrors.fullName ? "error-fullName" : undefined
              }
              className={getInputClass(Boolean(fieldErrors.fullName))}
            />
            {fieldErrors.fullName && (
              <p
                id="error-fullName"
                className="mt-1.5 text-[12px] font-medium text-red-700"
              >
                {fieldErrors.fullName}
              </p>
            )}
          </div>

          {/* Phone Number (Required) */}
          <div>
            <label
              htmlFor="contact-phone"
              className="block text-[13px] font-semibold text-[#17232C]"
            >
              Phone Number <span className="text-[#F26724]">*</span>
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              placeholder="(320) 555-0199"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                clearFieldError("phone");
              }}
              aria-invalid={Boolean(fieldErrors.phone)}
              aria-describedby={fieldErrors.phone ? "error-phone" : undefined}
              className={getInputClass(Boolean(fieldErrors.phone))}
            />
            {fieldErrors.phone && (
              <p
                id="error-phone"
                className="mt-1.5 text-[12px] font-medium text-red-700"
              >
                {fieldErrors.phone}
              </p>
            )}
          </div>

          {/* Email Address (Required) */}
          <div>
            <label
              htmlFor="contact-email"
              className="block text-[13px] font-semibold text-[#17232C]"
            >
              Email Address <span className="text-[#F26724]">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                clearFieldError("email");
              }}
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? "error-email" : undefined}
              className={getInputClass(Boolean(fieldErrors.email))}
            />
            {fieldErrors.email && (
              <p
                id="error-email"
                className="mt-1.5 text-[12px] font-medium text-red-700"
              >
                {fieldErrors.email}
              </p>
            )}
          </div>

          {/* Service Required (Required dropdown) */}
          <div>
            <label
              htmlFor="contact-serviceRequired"
              className="block text-[13px] font-semibold text-[#17232C]"
            >
              Service Required <span className="text-[#F26724]">*</span>
            </label>
            <select
              id="contact-serviceRequired"
              name="serviceRequired"
              required
              value={serviceRequired}
              onChange={(e) => {
                setServiceRequired(e.target.value);
                clearFieldError("serviceRequired");
              }}
              aria-invalid={Boolean(fieldErrors.serviceRequired)}
              aria-describedby={
                fieldErrors.serviceRequired
                  ? "error-serviceRequired"
                  : undefined
              }
              className={getInputClass(Boolean(fieldErrors.serviceRequired))}
            >
              <option value="">Select a service...</option>
              {CONTACT_SERVICE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {fieldErrors.serviceRequired && (
              <p
                id="error-serviceRequired"
                className="mt-1.5 text-[12px] font-medium text-red-700"
              >
                {fieldErrors.serviceRequired}
              </p>
            )}
          </div>

          {/* Vehicle Type (Optional) */}
          <div className="sm:col-span-2">
            <label
              htmlFor="contact-vehicleType"
              className="block text-[13px] font-semibold text-[#17232C]"
            >
              Vehicle Type{" "}
              <span className="font-normal text-slate-500">(Optional)</span>
            </label>
            <input
              id="contact-vehicleType"
              name="vehicleType"
              type="text"
              placeholder="e.g., AWD SUV, Pickup, Box Truck"
              value={vehicleType}
              onChange={(e) => {
                setVehicleType(e.target.value);
                clearFieldError("vehicleType");
              }}
              aria-invalid={Boolean(fieldErrors.vehicleType)}
              aria-describedby={
                fieldErrors.vehicleType ? "error-vehicleType" : undefined
              }
              className={getInputClass(Boolean(fieldErrors.vehicleType))}
            />
            {fieldErrors.vehicleType && (
              <p
                id="error-vehicleType"
                className="mt-1.5 text-[12px] font-medium text-red-700"
              >
                {fieldErrors.vehicleType}
              </p>
            )}
          </div>

          {/* Pickup Location (Required) + Current Location Option */}
          <div className="sm:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="contact-pickupLocation"
                className="block text-[13px] font-semibold text-[#17232C]"
              >
                Pickup Location <span className="text-[#F26724]">*</span>
              </label>

              <button
                type="button"
                onClick={handleRequestCurrentLocation}
                disabled={isLocating || isSubmitting}
                className="inline-flex cursor-pointer items-center gap-1.5 text-[12.5px] font-semibold text-[#2767C9] transition-colors hover:text-[#F26724] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <LocateFixed className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Use Current Location</span>
              </button>
            </div>

            <input
              id="contact-pickupLocation"
              name="pickupLocation"
              type="text"
              required
              placeholder="Street, highway, exit, or city"
              value={pickupLocation}
              onChange={(e) => {
                setPickupLocation(e.target.value);
                clearFieldError("pickupLocation");
                setLocationFeedback(null);
              }}
              aria-invalid={Boolean(fieldErrors.pickupLocation)}
              aria-describedby={
                fieldErrors.pickupLocation ? "error-pickupLocation" : undefined
              }
              className={getInputClass(Boolean(fieldErrors.pickupLocation))}
            />

            {/* Explicit Allow Access Confirmation */}
            {locationConfirmOpen && (
              <div
                role="region"
                aria-label="Allow location access confirmation"
                className="mt-2.5 rounded-md border border-[#2767C9]/30 bg-[#2767C9]/[0.05] p-3.5"
              >
                <p className="text-[13px] font-semibold text-[#17232C]">
                  Allow location access to detect your pickup address?
                </p>
                <p className="mt-1 text-[12.5px] leading-relaxed text-slate-600">
                  We only request your device location once to fill in the Pickup
                  Location field above.
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleConfirmLocationAccess}
                    disabled={isLocating}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-[#2767C9] px-3.5 py-2 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#1f55a8] disabled:cursor-not-allowed disabled:opacity-65"
                  >
                    {isLocating ? (
                      <>
                        <Loader2
                          className="h-3.5 w-3.5 animate-spin"
                          aria-hidden="true"
                        />
                        <span>Detecting Location...</span>
                      </>
                    ) : (
                      <>
                        <LocateFixed className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Allow Access</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setLocationConfirmOpen(false)}
                    disabled={isLocating}
                    className="inline-flex cursor-pointer items-center rounded-md border border-slate-300 bg-white px-3.5 py-2 text-[12.5px] font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-65"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {locationFeedback && (
              <p
                role={locationFeedback.type === "error" ? "alert" : "status"}
                className={`mt-1.5 text-[12px] font-medium ${
                  locationFeedback.type === "error"
                    ? "text-red-700"
                    : "text-emerald-700"
                }`}
              >
                {locationFeedback.text}
              </p>
            )}

            {fieldErrors.pickupLocation && (
              <p
                id="error-pickupLocation"
                className="mt-1.5 text-[12px] font-medium text-red-700"
              >
                {fieldErrors.pickupLocation}
              </p>
            )}
          </div>
        </div>

        {/* Additional Message (Optional) */}
        <div>
          <label
            htmlFor="contact-additionalMessage"
            className="block text-[13px] font-semibold text-[#17232C]"
          >
            Additional Message{" "}
            <span className="font-normal text-slate-500">(Optional)</span>
          </label>
          <textarea
            id="contact-additionalMessage"
            name="additionalMessage"
            rows={4}
            placeholder="Share destination details, vehicle condition (e.g., flat tire, no-start), or scheduling questions..."
            value={additionalMessage}
            onChange={(e) => {
              setAdditionalMessage(e.target.value);
              clearFieldError("additionalMessage");
            }}
            aria-invalid={Boolean(fieldErrors.additionalMessage)}
            aria-describedby={
              fieldErrors.additionalMessage
                ? "error-additionalMessage"
                : undefined
            }
            className={getInputClass(Boolean(fieldErrors.additionalMessage))}
          />
          {fieldErrors.additionalMessage && (
            <p
              id="error-additionalMessage"
              className="mt-1.5 text-[12px] font-medium text-red-700"
            >
              {fieldErrors.additionalMessage}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#F26724] px-7 py-3.5 text-[14px] font-semibold tracking-wide text-white transition-colors hover:bg-[#da5719] disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Submitting Enquiry...</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Submit Enquiry</span>
              </>
            )}
          </button>

          <p className="text-[12.5px] text-slate-500">
            Fields marked <span className="font-semibold text-[#F26724]">*</span>{" "}
            are required.
          </p>
        </div>
      </form>
    </div>
  );
}
