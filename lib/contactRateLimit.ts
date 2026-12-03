import crypto from "crypto";
import type { SanitizedContactEnquiry } from "@/lib/contactValidation";

const RATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;
const DUPLICATE_COOLDOWN_MS = 90 * 1000; // 90 seconds
const MAX_TRACKED_KEYS = 2000;

interface RateLimitStore {
  ipHits: Map<string, number[]>;
  recentFingerprints: Map<string, number>;
}

const globalForRateLimit = globalThis as typeof globalThis & {
  __centralTowingContactRateLimit?: RateLimitStore;
};

function getStore(): RateLimitStore {
  if (!globalForRateLimit.__centralTowingContactRateLimit) {
    globalForRateLimit.__centralTowingContactRateLimit = {
      ipHits: new Map(),
      recentFingerprints: new Map(),
    };
  }
  return globalForRateLimit.__centralTowingContactRateLimit;
}

function pruneStore(store: RateLimitStore, now: number) {
  if (store.ipHits.size > MAX_TRACKED_KEYS) {
    for (const [key, timestamps] of store.ipHits.entries()) {
      const fresh = timestamps.filter((ts) => now - ts < RATE_WINDOW_MS);
      if (fresh.length === 0) {
        store.ipHits.delete(key);
      } else {
        store.ipHits.set(key, fresh);
      }
    }
  }

  if (store.recentFingerprints.size > MAX_TRACKED_KEYS) {
    for (const [hash, expiresAt] of store.recentFingerprints.entries()) {
      if (expiresAt <= now) {
        store.recentFingerprints.delete(hash);
      }
    }
  }
}

export function extractClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const firstIp = forwarded.split(",")[0]?.trim();
    if (firstIp) return firstIp.slice(0, 64);
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, 64);
  return "local";
}

export function checkRateLimit(clientKey: string): {
  allowed: boolean;
  retryAfterSeconds: number;
} {
  const store = getStore();
  const now = Date.now();
  pruneStore(store, now);

  const existing = store.ipHits.get(clientKey) ?? [];
  const active = existing.filter((ts) => now - ts < RATE_WINDOW_MS);

  if (active.length >= MAX_REQUESTS_PER_WINDOW) {
    const oldest = active[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((RATE_WINDOW_MS - (now - oldest)) / 1000)
    );
    store.ipHits.set(clientKey, active);
    return { allowed: false, retryAfterSeconds };
  }

  active.push(now);
  store.ipHits.set(clientKey, active);
  return { allowed: true, retryAfterSeconds: 0 };
}

export function createEnquiryFingerprint(
  enquiry: SanitizedContactEnquiry
): string {
  const normalized = [
    enquiry.email.toLowerCase(),
    enquiry.phone.replace(/\D/g, ""),
    enquiry.serviceRequired.toLowerCase(),
    enquiry.pickupLocation.toLowerCase(),
    enquiry.additionalMessage.toLowerCase(),
  ].join("|");

  return crypto.createHash("sha256").update(normalized).digest("hex");
}

export function isDuplicateEnquiry(fingerprint: string): boolean {
  const store = getStore();
  const now = Date.now();
  const expiresAt = store.recentFingerprints.get(fingerprint);
  if (expiresAt && expiresAt > now) {
    return true;
  }
  if (expiresAt && expiresAt <= now) {
    store.recentFingerprints.delete(fingerprint);
  }
  return false;
}

export function markEnquirySent(fingerprint: string): void {
  const store = getStore();
  store.recentFingerprints.set(fingerprint, Date.now() + DUPLICATE_COOLDOWN_MS);
}
