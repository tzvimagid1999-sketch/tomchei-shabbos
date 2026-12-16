import { initBotId } from "botid/client/core";

// Vercel's invisible bot check, a second layer behind the Turnstile captcha.
// These must match the routes that call checkBotId() on the server.
initBotId({
  protect: [
    { path: "/api/usaepay", method: "POST" },
    { path: "/api/usaepay/recurring", method: "POST" },
  ],
});
