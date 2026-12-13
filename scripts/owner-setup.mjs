#!/usr/bin/env node
/**
 * Generate a fresh owner TOTP secret for Velora.
 *
 * Prints the base32 secret and an otpauth:// URL for your authenticator
 * app. Stores nothing — copy the secret into OWNER_TOTP_SECRET yourself
 * (in .env.local locally, or your host's environment settings).
 *
 * Usage: npm run owner:setup
 */
import { randomBytes } from "node:crypto";

const BASE32_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";

function base32Encode(bytes) {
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

const secret = base32Encode(randomBytes(20));
const issuer = "Velora";
const account = "Velora Owner";
const params = new URLSearchParams({
  secret,
  issuer,
  algorithm: "SHA1",
  digits: "6",
  period: "30"
});
const url = `otpauth://totp/${encodeURIComponent(issuer)}:${encodeURIComponent(account)}?${params.toString()}`;

console.log("Velora owner setup — two-step login secret");
console.log("");
console.log("1. Add this secret to your authenticator app (Google Authenticator, Authy, ...):");
console.log("");
console.log(`   ${secret}`);
console.log("");
console.log("   Or scan / open this otpauth URL:");
console.log("");
console.log(`   ${url}`);
console.log("");
console.log("2. Set it on the server as OWNER_TOTP_SECRET");
console.log("   (.env.local locally, or your host's environment settings).");
console.log("");
console.log("3. Also set OWNER_DASHBOARD_TOKEN to a long random string, e.g.:");
console.log("   openssl rand -hex 32");
console.log("");
console.log("Keep both values private. Nothing was saved by this script.");
