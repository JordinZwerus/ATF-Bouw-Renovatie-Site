const ALLOWED_ORIGIN = 'https://atfbouwenrenovatie.nl';
const PROJECT_TYPES = ['Badkamer', 'Toilet', 'Binnenrenovatie', 'Herstelwerk', 'Anders'];

const cors = {
  'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { ...cors, 'Content-Type': 'application/json' },
  });

const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors });
    }

    const origin = request.headers.get('Origin') ?? '';
    if (origin !== ALLOWED_ORIGIN) return json({ error: 'Verboden.' }, 403);
    if (request.method !== 'POST') return json({ error: 'Methode niet toegestaan.' }, 405);

    let body;
    try {
      body = await request.json();
    } catch {
      return json({ error: 'Ongeldige aanvraag.' }, 400);
    }

    const { name, email, phone, projectType, message, attachments } = body ?? {};

    if (!name || typeof name !== 'string' || name.length < 1 || name.length > 100)
      return json({ error: 'Ongeldige invoer.' }, 400);
    if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254)
      return json({ error: 'Ongeldige invoer.' }, 400);
    if (phone != null && phone !== '' && (typeof phone !== 'string' || phone.length > 30))
      return json({ error: 'Ongeldige invoer.' }, 400);
    if (!projectType || !PROJECT_TYPES.includes(projectType))
      return json({ error: 'Ongeldige invoer.' }, 400);
    if (!message || typeof message !== 'string' || message.length < 1 || message.length > 5000)
      return json({ error: 'Ongeldige invoer.' }, 400);

    const MAX_ATTACHMENTS = 4;
    const MAX_ATTACHMENT_BASE64_LENGTH = 7_000_000; // ~5MB binary

    let resendAttachments;
    if (attachments != null) {
      if (!Array.isArray(attachments) || attachments.length > MAX_ATTACHMENTS)
        return json({ error: 'Ongeldige bijlagen.' }, 400);

      const isValidAttachment = ({ filename, content } = {}) =>
        typeof filename === 'string' &&
        filename.length >= 1 &&
        filename.length <= 200 &&
        typeof content === 'string' &&
        content.length >= 1 &&
        content.length <= MAX_ATTACHMENT_BASE64_LENGTH;

      if (!attachments.every(isValidAttachment)) return json({ error: 'Ongeldige bijlagen.' }, 400);

      resendAttachments = attachments.map(({ filename, content }) => ({ filename, content }));
    }

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'ATF Bouw & Renovatie <noreply@atfbouwenrenovatie.nl>',
        to: 'arneflach@atfbouw-renovatie.nl',
        reply_to: email,
        subject: `Nieuw contactverzoek van ${escapeHtml(name)}`,
        html: `
          <div style="font-family:sans-serif;max-width:560px;margin:0 auto;color:#1a1a1a">
            <h2 style="margin-bottom:24px">Nieuw bericht via atfbouwenrenovatie.nl</h2>
            <table style="width:100%;border-collapse:collapse">
              <tr>
                <td style="padding:10px 0;border-bottom:1px solid #eee;color:#666;width:140px">Naam</td>
                <td style="padding:10px 0;border-bottom:1px solid #eee">${escapeHtml(name)}</td>
              </tr>
              <tr>
                <td style="padding:10px 0;border-bottom:1px solid #eee;color:#666">E-mail</td>
                <td style="padding:10px 0;border-bottom:1px solid #eee">
                  <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>
                </td>
              </tr>
              ${phone ? `
              <tr>
                <td style="padding:10px 0;border-bottom:1px solid #eee;color:#666">Telefoon</td>
                <td style="padding:10px 0;border-bottom:1px solid #eee">${escapeHtml(phone)}</td>
              </tr>` : ''}
              <tr>
                <td style="padding:10px 0;border-bottom:1px solid #eee;color:#666">Type project</td>
                <td style="padding:10px 0;border-bottom:1px solid #eee">${escapeHtml(projectType)}</td>
              </tr>
              <tr>
                <td style="padding:10px 0;color:#666;vertical-align:top">Bericht</td>
                <td style="padding:10px 0;white-space:pre-wrap">${escapeHtml(message)}</td>
              </tr>
            </table>
          </div>
        `,
        ...(resendAttachments && { attachments: resendAttachments }),
      }),
    });

    if (!res.ok) return json({ error: 'Verzenden mislukt. Probeer het later opnieuw.' }, 500);
    return json({ ok: true });
  },
};
