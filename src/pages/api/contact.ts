// src/pages/api/contact.ts
import type { APIRoute } from "astro";
import { Resend } from "resend";
import { env } from "cloudflare:workers";

export const prerender = false;

const escapeHtml = (str: string) =>
  str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
const BRANCH_ES: Record<string, string> = {
  platforms: "Plataformas Digitales y E-commerce",
  erp: "Centralización Operativa (ERP Odoo)",
  custom_software: "Software a Medida y Automatización",
  tech_capabilities: "Integraciones, BI, Cloud o Consultoría",
};

const CONTEXT_ES: Record<string, string> = {
  services: "Servicios profesionales o locales (captar clientes/citas)",
  products: "Venta de productos (catálogo, pedidos o tienda en línea)",
  b2b: "Empresa B2B (sitio corporativo)",
  manual: "Todo en Excel, libretas o chats",
  disconnected: "Varios sistemas que no se conectan entre sí",
  existing_odoo: "Ya usa Odoo (optimización o migración)",
  manual_tasks: "Tareas repetitivas que el equipo hace a mano",
  internal_portal: "Necesita plataforma o portal propio",
  saas: "Lanzar un producto digital / SaaS",
  integrations: "Integrar herramientas y APIs",
  bi: "Dashboards de datos / Business Intelligence",
  cloud: "Migración Cloud y DevOps",
  consulting: "Consultoría estratégica / Otro",
};

const URGENCY_ES: Record<string, string> = {
  high: "Lo antes posible (este mismo mes)",
  medium: "En 1 a 3 meses (planeando)",
  exploring: "Solo está explorando opciones",
};

const BUDGET_ES: Record<string, string> = {
  under_3500: "Menos de $3,500 MXN",
  "3500_9500": "Entre $3,500 y $9,500 MXN",
  over_9500: "$9,500 MXN o más",
  under_15k: "Menos de $15,000 MXN",
  "15k_45k": "Entre $15,000 y $45,000 MXN",
  over_45k: "Más de $45,000 MXN",
  undefined: "Aún no tiene presupuesto definido",
};

export const POST: APIRoute = async ({ request }) => {
  try {
    const RESEND_API_KEY = env.RESEND_API_KEY || import.meta.env.RESEND_API_KEY;
    const rawEmailTo = env.EMAIL_TO || import.meta.env.EMAIL_TO || "samajpablo@gmail.com";
    const EMAIL_TO = (typeof rawEmailTo === "string" ? rawEmailTo : "")
      .split(",")
      .map((e: string) => e.replace(/['"]/g, "").trim())
      .filter(Boolean);

    if (!RESEND_API_KEY) {
      return new Response(JSON.stringify({ error: "Missing RESEND_API_KEY" }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }

    const body = await request.json() as Record<string, unknown>;
    const name = String(body.name ?? "").trim().slice(0, 100);
    const contactType = body.contactType === "phone" ? "phone" : "email";
    const contactValue = String(body.contactValue ?? "").trim().slice(0, 254);
    const countryCode = body.countryCode ? String(body.countryCode).trim() : "";
    const branchId = String(body.branch ?? "");
    const contextId = String(body.context ?? "");
    const notes = String(body.notes ?? "").trim().slice(0, 2000);
    const urgencyId = String(body.urgency ?? "");
    const budgetId = String(body.budget ?? "");
    const lang = body.lang === "en" ? "en" : "es";
    const bookingUrl = String(body.bookingUrl ?? "https://cal.com/grupogarpe/diagnostico");

    if (!name || !contactValue) {
      return new Response(JSON.stringify({ error: "Missing required fields" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const branchLabel = BRANCH_ES[branchId] ?? (branchId || "No especificado");
    const contextLabel = CONTEXT_ES[contextId] ?? (contextId || "No especificado");
    const urgencyLabel = URGENCY_ES[urgencyId] ?? (urgencyId || "No especificado");
    const budgetLabel = BUDGET_ES[budgetId] ?? (budgetId || "No especificado");

    const resend = new Resend(RESEND_API_KEY);
    const safeName = escapeHtml(name);
    const fullPhone = `${countryCode.replace(/\D/g, "")}${contactValue.replace(/\D/g, "")}`;
    const contactDisplay =
      contactType === "phone"
        ? `<a href="https://wa.me/${fullPhone}">${escapeHtml(`${countryCode} ${contactValue}`)} (Abrir WhatsApp)</a>`
        : escapeHtml(contactValue);

    const internalHtml = `
      <h2>Nuevo lead calificado — Grupo GARPE</h2>
      <p><strong>Nombre:</strong> ${safeName}</p>
      <p><strong>Contacto (${contactType === "phone" ? "Teléfono" : "Correo"}):</strong> ${contactDisplay}</p>
      <p><strong>Idioma del formulario:</strong> ${lang === "en" ? "Inglés" : "Español"}</p>
      <hr />
      <p><strong>Servicio / Rama:</strong> ${escapeHtml(branchLabel)}</p>
      <p><strong>Contexto:</strong> ${escapeHtml(contextLabel)}</p>
      <p><strong>Urgencia:</strong> ${escapeHtml(urgencyLabel)}</p>
      <p><strong>Presupuesto:</strong> ${escapeHtml(budgetLabel)}</p>
      ${notes ? `<p><strong>Notas del prospecto:</strong><br/>${escapeHtml(notes).replace(/\n/g, "<br/>")}</p>` : ""}
    `;

    // 1. Correo interno al equipo
    const { error: internalError } = await resend.emails.send({
      from: "admin@grupogarpe.com",
      to: EMAIL_TO,
      subject: `Lead [${branchLabel}]: ${name.replace(/[\r\n]+/g, " ")}`,
      html: internalHtml,
      ...(contactType === "email" ? { replyTo: contactValue } : {}),
    });

    if (internalError) {
      console.error("Resend internal error:", internalError);
      return new Response(JSON.stringify({ error: internalError.message }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }

    // 2. Confirmación automática al prospecto (solo si dejó email)
    if (contactType === "email") {
      const isEn = lang === "en";
      await resend.emails.send({
        from: "Grupo GARPE <admin@grupogarpe.com>",
        to: [contactValue],
        subject: isEn
          ? "We received your request — Grupo GARPE"
          : "Recibimos tu diagnóstico — Grupo GARPE",
        html: isEn
          ? `<p>Hi ${safeName},</p><p>Thanks for sharing your project details. You can book a quick 15-minute discovery call directly here (your info is already pre-filled):</p><p><a href="${escapeHtml(bookingUrl)}">Book discovery call</a></p><p>— Grupo GARPE</p>`
          : `<p>Hola ${safeName},</p><p>Gracias por compartirnos los detalles de tu proyecto. Si aún no agendaste tu llamada de diagnóstico de 15 minutos, puedes hacerlo aquí (tus datos ya están prellenados):</p><p><a href="${escapeHtml(bookingUrl)}">Agendar llamada de diagnóstico</a></p><p>— Equipo Grupo GARPE</p>`,
      });
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("Unhandled error in /api/contact:", err);
    return new Response(JSON.stringify({ error: "Internal server error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
};