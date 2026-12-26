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
  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) return fail("Email service is not configured.", 503);
  const safe = (value: string) => value.replace(/[&<>\"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character] ?? character);
  const cleanName = name.trim();
  const cleanMessage = message.trim();
  try {
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { accept: "application/json", "api-key": apiKey, "content-type": "application/json" },
      body: JSON.stringify({
        sender: { name: site.name, email: site.email },
        to: [{ name: site.name, email: site.email }],
        replyTo: { name: cleanName, email },
        subject: "Portfolio contact — " + cleanName,
        textContent: `Name: ${cleanName}\nEmail: ${email}\n\n${cleanMessage}`,
        htmlContent: `<h2>New portfolio message</h2><p><strong>Name:</strong> ${safe(cleanName)}</p><p><strong>Email:</strong> ${safe(email)}</p><p>${safe(cleanMessage).replace(/\n/g, "<br />")}</p>`,
      }),
      signal: AbortSignal.timeout(35000),
    });
    if (!response.ok) return fail("The email service could not accept this message. Please try again shortly.", 502);
    return Response.json({ success: true });
  } catch {
    return fail("The email service is temporarily unavailable. Please try again shortly.", 503);
  }
}
