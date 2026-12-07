export interface TurnstileVerifyResult {
  ok: boolean;
  skipped?: boolean;
  errorCodes?: string[];
  message?: string;
}

export function isTurnstileConfigured(): boolean {
  return Boolean(process.env.TURNSTILE_SECRET_KEY?.trim());
}

export async function verifyTurnstileToken(
  token: string | undefined | null,
  remoteIp?: string | null
): Promise<TurnstileVerifyResult> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret) {
    return { ok: true, skipped: true };
  }

  const trimmedToken = (token || '').trim();
  if (!trimmedToken) {
    return {
      ok: false,
      message: 'Please complete the Cloudflare Turnstile security check.',
    };
  }

  const body = new URLSearchParams({
    secret,
    response: trimmedToken,
  });
  if (remoteIp) {
    body.set('remoteip', remoteIp);
  }

  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
    });

    if (!res.ok) {
      return {
        ok: false,
        message: 'Unable to verify CAPTCHA right now. Please try again.',
      };
    }

    const data = (await res.json()) as {
      success: boolean;
      'error-codes'?: string[];
    };

    if (!data.success) {
      return {
        ok: false,
        errorCodes: data['error-codes'],
        message: 'Security verification failed or expired. Please try the CAPTCHA again.',
      };
    }

    return { ok: true };
  } catch {
    return {
      ok: false,
      message: 'Unable to reach Cloudflare Turnstile verification. Please try again.',
    };
  }
}
