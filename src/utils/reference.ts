// Complaint references are read aloud and copied by hand, so they use an
// alphabet without look-alikes (no 0/O, 1/I/L, U/V).
const ALPHABET = '23456789ABCDEFGHJKMNPQRSTWXYZ';

export function newReference(length = 10): string {
  const bytes = crypto.getRandomValues(new Uint8Array(length));
  let out = '';
  // 29 symbols: reject bytes >= 232 (8 x 29) so every symbol is equally likely.
  for (let i = 0; out.length < length; i++) {
    const b = i < bytes.length ? bytes[i]! : crypto.getRandomValues(new Uint8Array(1))[0]!;
    if (b < 232) out += ALPHABET[b % 29];
  }
  return out;
}

/** The reference shown to people: new ids are the reference itself. */
export function referenceOf(id: string): string {
  return id.length === 10 ? id : id.slice(0, 8).toUpperCase();
}
