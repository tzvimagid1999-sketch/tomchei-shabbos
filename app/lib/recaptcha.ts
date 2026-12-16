// Server-side check for the Google reCAPTCHA ("I'm not a robot") box on the
// donation form. The token must be verified here, or a bot could skip the box
// and POST straight to the charge routes.
export async function verifyRecaptcha(token: unknown): Promise<boolean> {
  const secret = process.env.RECAPTCHA_SECRET_KEY?.trim();
  // Fails CLOSED: a missing key blocks charges rather than skipping the check.
  if (!secret) {
    console.error("reCAPTCHA: RECAPTCHA_SECRET_KEY is not set");
    return false;
  }
  if (!token || typeof token !== "string") return false;

  try {
    const res = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret, response: token }),
      cache: "no-store",
    });
    const data = await res.json();
    return data.success === true;
  } catch (err) {
    console.error("reCAPTCHA verification failed:", err instanceof Error ? err.message : err);
    return false;
  }
}
