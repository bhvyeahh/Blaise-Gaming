// Bounded request parsing, independent of Next/Resend so it can be tested offline.
export class WaitlistInputError extends Error {
  readonly status: number;
  constructor(status: number, message: string) { super(message); this.status = status; }
}
export async function readWaitlistEmail(req: Request): Promise<string> {
  const origin = req.headers.get('origin');
  if (req.headers.get('sec-fetch-site') === 'cross-site' || (origin && origin !== new URL(req.url).origin)) {
    throw new WaitlistInputError(403, 'Cross-site requests are not allowed.');
  }
  if (req.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    throw new WaitlistInputError(415, 'JSON required.');
  }
  if (!req.body) throw new WaitlistInputError(400, 'Email is required.');
  const reader = req.body.getReader();
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let size = 0, text = '';
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 2048) { await reader.cancel(); throw new WaitlistInputError(413, 'Request too large.'); }
      text += decoder.decode(value, { stream: true });
    }
    text += decoder.decode();
  } catch (e) {
    if (e instanceof WaitlistInputError) throw e;
    throw new WaitlistInputError(400, 'Invalid request.');
  } finally { reader.releaseLock(); }
  let data: unknown;
  try { data = JSON.parse(text); } catch { throw new WaitlistInputError(400, 'Invalid request.'); }
  if (!data || typeof data !== 'object' || Array.isArray(data) || Object.keys(data).length !== 1 || !('email' in data) || typeof data.email !== 'string') {
    throw new WaitlistInputError(400, 'Enter a valid email address.');
  }
  const email = data.email.trim();
  if (email.length > 254 || !/^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?)+$/i.test(email) || email.split('@')[0].length > 64 || email.split('@')[0].startsWith('.') || email.split('@')[0].endsWith('.') || email.split('@')[0].includes('..')) {
    throw new WaitlistInputError(400, 'Enter a valid email address.');
  }
  return email;
}
