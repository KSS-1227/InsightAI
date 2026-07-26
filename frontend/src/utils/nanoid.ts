// src/utils/nanoid.ts
// Tiny ID generator — no external dep needed
export function nanoid(size = 12): string {
  const chars =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let id = '';
  const bytes = crypto.getRandomValues(new Uint8Array(size));
  for (const byte of bytes) {
    id += chars[byte % chars.length];
  }
  return id;
}
