import { site } from "@/data/site";
export const maxDuration = 60;
export async function POST(request: Request) {
  const fail = (message: string, status = 400) => Response.json({ success: false, message }, { status });
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin && origin !== site.url) return fail("Invalid request origin.", 403);
  if (Number(request.headers.get("content-length")) > 15000) return fail("Message is too long.", 413);
  let input;
  try { input = await request.json(); } catch { return fail("Invalid message."); }
  if (!input || typeof input !== "object") return fail("Invalid message.");
  if (input._honey) return fail("Unable to submit this message.");
  const { name, email, message } = input;
  if (typeof name !== "string" || name.trim().length < 2 || name.length > 120 ||
      typeof email !== "string" || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      typeof message !== "string" || message.trim().length < 10 || message.length > 8000) return fail("Enter a valid name, email and message of 10–8000 characters.");
  try {
    const response = await fetch("https://formsubmit.co/ajax/" + site.email, {
      method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json", Referer: site.url + "/", Origin: site.url, "User-Agent": "MadPortfolio/1.0" },
      body: JSON.stringify({ name: name.trim(), email, message: message.trim(), _subject: "Portfolio contact — " + name.trim(), _template: "table" }),
      signal: AbortSignal.timeout(35000),
    });
    const data = await response.json();
    if (/activat/i.test(data.message || "")) return fail("The inbox needs activation. Please email " + site.email + " directly for now.", 503);
    if (!response.ok || ![true, "true"].includes(data.success)) return fail("The email service could not accept this message. Please try again shortly.", 502);
    return Response.json({ success: true });
  } catch {
    return fail("The email service is temporarily unavailable. Your message is preserved. Please try again shortly.", 503);
  }
}
