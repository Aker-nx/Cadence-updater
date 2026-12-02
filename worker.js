// Cloudflare Worker: swaps the GitHub sign-in code for an access token.
// Variables to set in Cloudflare: CLIENT_ID, CLIENT_SECRET (secret), ALLOWED_ORIGIN (e.g. https://you.github.io)
export default {
  async fetch(req, env) {
    const cors = {
      'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN,
      'Access-Control-Allow-Headers': 'content-type',
      'Access-Control-Allow-Methods': 'POST,OPTIONS',
    };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method !== 'POST') return new Response('ok', { headers: cors });
    const { code } = await req.json();
    const r = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ client_id: env.CLIENT_ID, client_secret: env.CLIENT_SECRET, code }),
    });
    const d = await r.json();
    return new Response(JSON.stringify({ access_token: d.access_token, error: d.error_description }), {
      headers: { ...cors, 'Content-Type': 'application/json' },
    });
  },
};
