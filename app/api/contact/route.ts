import { Resend } from 'resend';

const recipient = 'jeremiekimpioka52@gmail.com';
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'La requête est invalide.' }, { status: 400 });
  }

  if (!body || typeof body !== 'object') {
    return Response.json({ error: 'La requête est invalide.' }, { status: 400 });
  }

  const form = body as Record<string, unknown>;

  // Honeypot anti-spam : on répond comme si l’envoi avait réussi.
  if (typeof form.website === 'string' && form.website.trim()) {
    return Response.json({ success: true });
  }

  const name = typeof form.name === 'string' ? form.name.trim() : '';
  const email = typeof form.email === 'string' ? form.email.trim() : '';
  const message = typeof form.message === 'string' ? form.message.trim() : '';

  if (
    !name || name.length > 120 ||
    !email || email.length > 254 || !emailPattern.test(email) ||
    !message || message.length > 5000
  ) {
    return Response.json({ error: 'Vérifie les champs et réessaie.' }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const sender = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !sender) {
    return Response.json(
      { error: 'Le service e-mail n’est pas encore configuré sur le serveur.' },
      { status: 503 },
    );
  }

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: sender,
      to: [recipient],
      replyTo: email,
      subject: `Nouveau message du portfolio — ${name}`,
      text: `Nom : ${name}\nE-mail : ${email}\n\nMessage :\n${message}`,
    });

    if (error) {
      console.error('Contact email provider returned an error:', error.name, error.statusCode);
      return Response.json(
        { error: 'L’envoi a échoué. Réessaie dans quelques instants.' },
        { status: 502 },
      );
    }

    return Response.json({ success: true, id: data?.id });
  } catch (error) {
    console.error(
      'Contact email request failed:',
      error instanceof Error ? error.name : 'UnknownError',
    );
    return Response.json(
      { error: 'L’envoi a échoué. Réessaie dans quelques instants.' },
      { status: 502 },
    );
  }
}
