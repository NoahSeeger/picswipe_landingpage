// Legal contact details. The postal address is NOT stored in this (public) repo:
// set LEGAL_ADDRESS at build time (Netlify env var / local .env.local),
// lines separated by "|", e.g. "c/o Example Service|Street 1|12345 City|Germany".
//
// Values are reversed + base64-encoded on the server so they never appear as plain
// text in the HTML. A small client component decodes them for human visitors.

export const legalName = "Noah Seeger";

const email = "noahseeger@outlook.de";

function encode(value: string) {
  return Buffer.from([...value].reverse().join(""), "utf8").toString("base64");
}

export function encodedEmail() {
  return encode(email);
}

export function encodedAddress(): string | null {
  const raw = process.env.LEGAL_ADDRESS?.trim();
  if (!raw) return null;
  return encode(raw.split("|").map((line) => line.trim()).join("\n"));
}
