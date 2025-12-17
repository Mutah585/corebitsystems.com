// src/lib/obfuscateEmail.ts
export function obfuscateEmail(email: string) {
  return email.replace("@", " [at] ").replace(/\./g, " [dot] ");
}