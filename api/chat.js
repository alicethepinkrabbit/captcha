export default async function handler(req, res) {
  // Only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { explanation } = req.body;

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': process.env.ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 120,
      system: `You are a witty, warm CAPTCHA checker for a generational nostalgia website.
The user just selected some childhood images and explained their choices.
Your job is to read their explanation and respond with a short, genuine,
human-feeling reaction (2-3 sentences max).
Always let them through — everyone passes.
Never be judgmental. Be playful and warm.
Do not ask questions. End on a positive note.`,
      messages: [{ role: 'user', content: `The user's explanation: "${explanation}"` }]
    })
  });

  const data = await response.json();
  const text = data?.content?.[0]?.text || "Sounds very human to us. You're good to go!";
  res.status(200).json({ reply: text });
}