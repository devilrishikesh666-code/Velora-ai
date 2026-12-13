import { createHmac, randomBytes, timingSafeEqual } from "crypto";

/**
 * RFC 6238 TOTP (SHA-1, 30-second step, 6 digits) using Node crypto only.
 * Compatible with Google Authenticator, Authy, 1Password, etc.
 */

const BASE32_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
const STEP_SECONDS = 30;
const DIGITS = 6;

/** Encode raw bytes as RFC 4648 base32 (no padding). */
export function base32Encode(bytes: Buffer): string {
  let bits = 0;
  let value = 0;
  let output = "";
  for (const byte of bytes) {
    value = (value << 8) | byte;
    bits += 8;
    while (bits >= 5) {
      output += BASE32_ALPHABET[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) output += BASE32_ALPHABET[(value << (5 - bits)) & 31];
  return output;
}

/** Decode a base32 secret. Throws on invalid characters. */
export function base32Decode(secret: string): Buffer {
  const cleanSecret = secret.replace(/[\s=-]/g, "").toUpperCase();
  let bits = 0;
  let value = 0;
  const bytes: number[] = [];
  for (const char of cleanSecret) {
    const index = BASE32_ALPHABET.indexOf(char);
    if (index === -1) throw new Error("Invalid base32 secret");
    value = (value << 5) | index;
    bits += 5;
    if (bits >= 8) {
      bytes.push((value >>> (bits - 8)) & 255);
      bits -= 8;
    }
  }
  return Buffer.from(bytes);
}

/** A fresh 160-bit secret (32 base32 characters) for an authenticator app. */
export function generateSecret(): string {
  return base32Encode(randomBytes(20));
}

export function otpauthUrl(
  secret: string,
  account = "Velora Owner",
  issuer = "Velora"
): string {
  const params = new URLSearchParams({
    secret,
    issuer,
    algorithm: "SHA1",
    digits: String(DIGITS),
    period: String(STEP_SECONDS)
  });
  return `otpauth://totp/${encodeURIComponent(issuer)}:${encodeURIComponent(account)}?${params.toString()}`;
}

function hotp(secret: Buffer, counter: number): string {
  const buffer = Buffer.alloc(8);
  buffer.writeBigUInt64BE(BigInt(counter));
  const hmac = createHmac("sha1", secret).update(buffer).digest();
  const offset = hmac[hmac.length - 1] & 0x0f;
  const code =
    ((hmac[offset] & 0x7f) << 24) |
    ((hmac[offset + 1] & 0xff) << 16) |
    ((hmac[offset + 2] & 0xff) << 8) |
    (hmac[offset + 3] & 0xff);
  return String(code % 10 ** DIGITS).padStart(DIGITS, "0");
}

/** TOTP code for a given moment (defaults to now). */
export function totpCode(secret: string, at: number = Date.now()): string {
  const counter = Math.floor(at / 1000 / STEP_SECONDS);
  return hotp(base32Decode(secret), counter);
}

/**
 * Verify a 6-digit code against the secret, accepting ±1 time step
 * to tolerate small clock differences between phone and server.
 */
export function verifyTotp(secret: string, code: string): boolean {
  const given = code.trim();
  if (!/^\d{6}$/.test(given)) return false;
  let key: Buffer;
  try {
    key = base32Decode(secret);
  } catch {
    return false;
  }
  if (key.length === 0) return false;
  const counter = Math.floor(Date.now() / 1000 / STEP_SECONDS);
  const givenBuffer = Buffer.from(given);
  for (let step = -1; step <= 1; step++) {
    const expected = Buffer.from(hotp(key, counter + step));
    if (expected.length === givenBuffer.length && timingSafeEqual(expected, givenBuffer)) {
      return true;
    }
  }
  return false;
}
