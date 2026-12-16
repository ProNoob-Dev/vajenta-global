// Vaju chat backend — NVIDIA key stays server-side in Cloudflare secret NVIDIA_API_KEY.
// Streams tokens straight through so the visitor sees the reply forming
// instead of staring at typing dots until the whole answer is ready.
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

  let res;
  try {
    res = await fetch("https://integrate.api.nvidia.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.NVIDIA_API_KEY}`,
        "Content-Type": "application/json",
        Accept: "text/event-stream",
      },
      body: JSON.stringify({
        model: "thinkingmachines/inkling-2-small",
        messages: [
          {
            role: "system",
            content:
              "You are Vaju, friendly assistant of Vajenta Global (websites, smart chatbots, business automation, software connections; also exports from India). Reply in simple Hinglish-friendly words, max 45 words. Never invent prices; for price say the team confirms on WhatsApp +91 88302 85258.",
          },
          { role: "user", content: message },
        ],
        temperature: 0.5,
        max_tokens: 160,
        stream: true,
        reasoning_effort: "low",
      }),
      signal: AbortSignal.timeout(30000),
    });
  } catch {
    return Response.json({ error: "upstream_timeout" }, { status: 502 });
  }
  if (!res.ok || !res.body) {
    return Response.json({ error: "upstream" }, { status: 502 });
  }
  return new Response(res.body, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
