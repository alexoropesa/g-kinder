import type { APIRoute } from 'astro';
import { mkdir, readFile, writeFile, appendFile } from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';

export const prerender = false;

interface LeadPayload {
  parentName: string;
  phone: string;
  email: string;
  childAge: string;
  visitDate: string;
  programInterest?: string;
  privacyConsent: boolean;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_AGES = new Set(['2 años', '3 años', '4 años', '5 años']);

function sanitize(value: unknown, maxLen = 140): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[<>]/g, '').trim().slice(0, maxLen);
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const raw = (await request.json()) as Partial<LeadPayload>;

    const parentName = sanitize(raw.parentName, 100);
    const phone = sanitize(raw.phone, 32);
    const email = sanitize(raw.email, 120).toLowerCase();
    const childAge = sanitize(raw.childAge, 20);
    const visitDate = sanitize(raw.visitDate, 20);
    const programInterest = sanitize(raw.programInterest ?? 'Tour general', 40);
    const privacyConsent = raw.privacyConsent === true;

    const errors: Record<string, string> = {};

    if (parentName.length < 2) {
      errors.parentName = 'Ingresa el nombre completo del padre o tutor.';
    }
    if (phone.replace(/\D/g, '').length < 8) {
      errors.phone = 'Ingresa un teléfono de contacto válido.';
    }
    if (!EMAIL_RE.test(email)) {
      errors.email = 'Ingresa un correo electrónico válido.';
    }
    if (!ALLOWED_AGES.has(childAge)) {
      errors.childAge = 'Selecciona la edad del niño o niña.';
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(visitDate)) {
      errors.visitDate = 'Elige una fecha válida para tu visita.';
    }
    if (!privacyConsent) {
      errors.privacyConsent = 'Debes aceptar el aviso de privacidad de menores y tutores.';
    }

    if (Object.keys(errors).length > 0) {
      return new Response(
        JSON.stringify({ ok: false, message: 'Revisa los campos marcados.', errors }),
        {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        },
      );
    }

    const referenceId = `LUMA-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const createdAt = new Date().toISOString();

    const record = {
      referenceId,
      createdAt,
      parentName,
      phone,
      email,
      childAge,
      visitDate,
      programInterest,
      privacyConsent,
      source: 'landing-admissions-form',
      status: 'pending_confirmation',
    };

    const dataDir = path.resolve(process.cwd(), 'data');
    await mkdir(dataDir, { recursive: true });

    const leadsFile = path.join(dataDir, 'admissions-leads.json');
    let existing: unknown[] = [];
    try {
      const content = await readFile(leadsFile, 'utf-8');
      const parsed = JSON.parse(content);
      if (Array.isArray(parsed)) existing = parsed;
    } catch {
      existing = [];
    }

    existing.push(record);
    await writeFile(leadsFile, JSON.stringify(existing, null, 2), 'utf-8');

    const notificationEntry = JSON.stringify({
      type: 'ADMIN_EMAIL_NOTIFICATION',
      to: 'admisiones@lumakinder.edu.mx',
      subject: `[Nueva Solicitud Tour] ${parentName} · ${childAge} (${visitDate})`,
      referenceId,
      createdAt,
      summary: `${parentName} (${phone} / ${email}) solicitó visita el ${visitDate}.`,
    });

    await appendFile(path.join(dataDir, 'admin-notifications.log'), `${notificationEntry}\n`, 'utf-8');

    return new Response(
      JSON.stringify({
        ok: true,
        referenceId,
        visitDate,
        message: 'Solicitud recibida. Confirmaremos tu horario en menos de 2 horas hábiles.',
      }),
      {
        status: 201,
        headers: { 'Content-Type': 'application/json' },
      },
    );
  } catch {
    return new Response(
      JSON.stringify({ ok: false, message: 'No pudimos procesar tu solicitud. Intenta de nuevo.' }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      },
    );
  }
};
