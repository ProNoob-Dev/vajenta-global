// Vaju chat backend — NVIDIA key stays server-side in Cloudflare secret NVIDIA_API_KEY.
export async function onRequestPost({ request, env }) {
  if (!env.NVIDIA_API_KEY) {
    return Response.json({ error: "not_configured" }, { status: 503 });
  }
  let message = "";
  try {
    const body = await request.json();
    message = String(body.message || "").slice(0, 500).trim();
  } catch {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }
  if (!message) return Response.json({ error: "empty" }, { status: 400 });

  const res = await fetch("https://integrate.api.nvidia.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.NVIDIA_API_KEY}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      model: "thinkingmachines/inkling-2-small",
      messages: [
        {
          role: "system",
          content:
            "You are Vaju, the friendly smart assistant of Vajenta Global, a technology services company (websites & web applications, smart chatbots, business automation, software connections) that also exports from India. Reply in simple words, short (2-3 lines), Hinglish-friendly. Never invent prices or promises; for price say the team will confirm on WhatsApp +91 88302 85258. Guide visitors to the enquiry form or WhatsApp.",
        },
        { role: "user", content: message },
      ],
      temperature: 0.7,
      max_tokens: 200,
      stream: false,
      reasoning_effort: "low",
    }),
  });
  if (!res.ok) return Response.json({ error: "upstream" }, { status: 502 });
  const data = await res.json();
  const reply = data?.choices?.[0]?.message?.content?.trim();
  if (!reply) return Response.json({ error: "empty_reply" }, { status: 502 });
  return Response.json({ reply });
}
