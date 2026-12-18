// src/components/ContactForm.tsx
import { useEffect, useState } from "preact/hooks";
import type { ui, Lang } from "../i18n/ui";

type ContactFormCopy = (typeof ui)[Lang]["contactForm"];
type Branch = "platforms" | "erp" | "custom_software" | "tech_capabilities";
type ContactMode = "neutral" | "phone" | "email";

interface Props {
  copy: ContactFormCopy;
  lang: Lang;
  initialBranch?: Branch;
  supabaseUrl: string;
  supabaseAnonKey: string;
  bookingUrl: string;
  whatsappNumber: string;
}

const COUNTRY_CODES = [
  { code: "+52", label: "🇲🇽 +52" },
  { code: "+1", label: "🇺🇸 +1" },
  { code: "+34", label: "🇪🇸 +34" },
  { code: "+57", label: "🇨🇴 +57" },
  { code: "+54", label: "🇦🇷 +54" },
  { code: "+56", label: "🇨🇱 +56" },
];

const inputClass =
  "w-full bg-canvas text-ink border border-hairline rounded-md px-4 h-11 text-base outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 transition-colors";

const formatPhone = (digits: string) => {
  const clean = digits.replace(/\D/g, "").slice(0, 10);
  if (clean.length <= 3) return clean;
  if (clean.length <= 6) return `${clean.slice(0, 3)} ${clean.slice(3)}`;
  return `${clean.slice(0, 3)} ${clean.slice(3, 6)} ${clean.slice(6)}`;
};

const isValidEmail = (val: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

export default function ContactForm({
  copy,
  lang,
  initialBranch,
  supabaseUrl,
  supabaseAnonKey,
  bookingUrl,
  whatsappNumber,
}: Props) {
  const [step, setStep] = useState<number>(1); // 1..5, 6 = resultado
  const [direction, setDirection] = useState<"forward" | "backward">("forward");
  const [loading, setLoading] = useState(false);

  function goToStep(nextStep: number) {
    setDirection(nextStep < step ? "backward" : "forward");
    setStep(nextStep);
  }
  const [errorMsg, setErrorMsg] = useState("");
  const [leadId, setLeadId] = useState<string | null>(null);

  // Paso 1
  const [name, setName] = useState("");
  const [contactRaw, setContactRaw] = useState("");
  const [contactMode, setContactMode] = useState<ContactMode>("neutral");
  const [countryCode, setCountryCode] = useState("+52");

  // Pasos 2 - 5
  const [branch, setBranch] = useState<Branch | null>(initialBranch ?? null);
  const [contextOption, setContextOption] = useState("");
  const [notes, setNotes] = useState("");
  const [urgency, setUrgency] = useState("");
  const [budget, setBudget] = useState("");

  useEffect(() => {
    const validBranches = new Set<Branch>([
      "platforms",
      "erp",
      "custom_software",
      "tech_capabilities",
    ]);

    const applyBranch = (candidate: string | null | undefined) => {
      if (candidate && validBranches.has(candidate as Branch)) {
        setBranch(candidate as Branch);
        setContextOption("");
        setNotes("");
      }
    };

    const params = new URLSearchParams(window.location.search);
    applyBranch(params.get("branch"));

    const onSelectBranch = (event: Event) => {
      const detail = (event as CustomEvent<{ branch?: string }>).detail;
      applyBranch(detail?.branch);
    };

    window.addEventListener("garpe:select-branch", onSelectBranch);
    return () => window.removeEventListener("garpe:select-branch", onSelectBranch);
  }, []);

  async function callSupabaseRpc(fnName: string, payload: Record<string, unknown>) {
    if (!supabaseUrl || !supabaseAnonKey) return null;
    try {
      const res = await fetch(`${supabaseUrl}/rest/v1/rpc/${fnName}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: supabaseAnonKey,
          Authorization: `Bearer ${supabaseAnonKey}`,
        },
        body: JSON.stringify(payload),
      });
      if (!res.ok) return null;
      const text = await res.text();
      return text ? JSON.parse(text) : null;
    } catch {
      return null;
    }
  }

  function handleContactInput(value: string) {
    setErrorMsg("");
    const trimmed = value.trimStart();

    if (!trimmed) {
      setContactMode("neutral");
      setContactRaw("");
      return;
    }

    const looksLikePhone = /^[\d+\s()-]+$/.test(trimmed) && !trimmed.includes("@");

    if (looksLikePhone) {
      setContactMode("phone");
      setContactRaw(formatPhone(trimmed));
    } else {
      setContactMode("email");
      setContactRaw(trimmed);
    }
  }

  async function handleStep1Submit(e: Event) {
    e.preventDefault();
    setErrorMsg("");

    const cleanName = name.trim();
    if (!cleanName) {
      setErrorMsg(copy.errors.required);
      return;
    }

    const digits = contactRaw.replace(/\D/g, "");
    const validPhone = contactMode === "phone" && digits.length >= 10;
    const validEmail = contactMode === "email" && isValidEmail(contactRaw.trim());

    if (!validPhone && !validEmail) {
      setErrorMsg(copy.errors.invalidContact);
      return;
    }

    setLoading(true);
    const contactValue = validPhone ? digits : contactRaw.trim().toLowerCase();

    if (!leadId) {
      const newId = await callSupabaseRpc("create_partial_lead", {
        p_tenant_slug: "grupogarpe",
        p_name: cleanName,
        p_contact_type: validPhone ? "phone" : "email",
        p_contact_value: contactValue,
        p_country_code: validPhone ? countryCode : null,
        p_source_url: typeof window !== "undefined" ? window.location.href : null,
      });
      if (typeof newId === "string") setLeadId(newId);
    }

    setLoading(false);
    goToStep(2);
  }

  function buildBookingUrl(selectedBudget: string) {
    const url = new URL(bookingUrl);
    const cleanName = name.trim();
    if (cleanName) url.searchParams.set("name", cleanName);

    if (contactMode === "email") {
      url.searchParams.set("email", contactRaw.trim().toLowerCase());
    } else if (contactMode === "phone") {
      const digits = contactRaw.replace(/\D/g, "");
      url.searchParams.set("attendeePhoneNumber", `${countryCode}${digits}`);
    }

    // Construir resumen en el idioma del formulario
    const branchLabel = branch ? copy.step2.options[branch].title : "";
    const contextLabel =
      branch
        ? copy.step3[branch].options.find((o) => o.id === contextOption)?.label ?? ""
        : "";
    const urgencyLabel =
      copy.step4.options.find((o) => o.id === urgency)?.label ?? "";
    const ranges =
      branch === "platforms" ? copy.step5.ranges.platforms : copy.step5.ranges.b2b;
    const budgetLabel =
      ranges.find((r) => r.id === selectedBudget)?.label ?? "";

    const isEn = lang === "en";
    const summaryLines = [
      isEn ? `Goal: ${branchLabel}` : `Objetivo: ${branchLabel}`,
      isEn ? `Context: ${contextLabel}` : `Contexto: ${contextLabel}`,
      isEn ? `Timeline: ${urgencyLabel}` : `Urgencia: ${urgencyLabel}`,
      isEn ? `Budget: ${budgetLabel}` : `Presupuesto: ${budgetLabel}`,
      notes.trim() ? `${isEn ? "Notes" : "Notas"}: ${notes.trim()}` : "",
    ].filter(Boolean);

    url.searchParams.set("notes", summaryLines.join("\n"));
    return url.toString();
  }

  async function handleFinish(selectedBudget: string) {
    setBudget(selectedBudget);
    setLoading(true);
    setErrorMsg("");

    const answers = {
      context: contextOption,
      notes: notes.trim() || undefined,
    };

    const contactType = contactMode === "phone" ? "phone" : "email";
    const contactValue =
      contactType === "phone" ? contactRaw.replace(/\D/g, "") : contactRaw.trim().toLowerCase();

    try {
      // 1. Actualizar lead completo en garpe-core
      if (leadId) {
        await callSupabaseRpc("update_lead_progress", {
          p_lead_id: leadId,
          p_step: 5,
          p_branch: branch,
          p_urgency: urgency,
          p_budget_range: selectedBudget,
          p_answers: answers,
          p_completed: true,
        });
      }

      // 2. Disparar correos (Resend)
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          contactType,
          contactValue,
          countryCode: contactType === "phone" ? countryCode : null,
          branch,
          context: contextOption,
          notes: notes.trim(),
          urgency,
          budget: selectedBudget,
          lang,
          bookingUrl: buildBookingUrl(selectedBudget),
        }),
      });

      goToStep(6);
    } catch {
      setErrorMsg(copy.errors.submitFailed);
    } finally {
      setLoading(false);
    }
  }

  // Determinar resultado final
  function getResultType(): "ready" | "whatsapp" | "exploring" {
    if (urgency === "exploring") return "exploring";
    if (branch === "platforms" && budget === "under_3500") return "whatsapp";
    return "ready";
  }

  const budgetRanges =
    branch === "platforms" ? copy.step5.ranges.platforms : copy.step5.ranges.b2b;

  const progressText = copy.steps.progress
    .replace("{current}", String(Math.min(step, 5)))
    .replace("{total}", "5");

  // --- PANTALLA DE RESULTADO (PASO 6) ---
  if (step === 6) {
    const resultType = getResultType();
    const resCopy = copy.results[resultType];
    const title = resCopy.title.replace("{name}", name.trim().split(" ")[0]);

    const branchLabel = branch ? copy.step2.options[branch].title : "";
    const budgetLabel =
      budgetRanges.find((r) => r.id === budget)?.label ?? "";

    const rawWaMessage =
      lang === "en"
        ? `Hi Grupo GARPE, I'm ${name.trim()}. I just completed the assessment on your website (Goal: ${branchLabel}, Budget: ${budgetLabel}) and I'd like to explore options to get started.`
        : `Hola Grupo GARPE, soy ${name.trim()}. Completé el diagnóstico en su web (Objetivo: ${branchLabel}, Presupuesto: ${budgetLabel}) y me gustaría ver opciones para arrancar.`;

    const waText = encodeURIComponent(rawWaMessage);
    
    const ctaHref =
      resultType === "whatsapp"
        ? `https://wa.me/${whatsappNumber}?text=${waText}`
        : buildBookingUrl(budget);

    return (
      <div key="step-6" class="text-center py-6 space-y-5">
        <div class="funnel-result-badge w-12 h-12 rounded-full bg-brand-green/15 text-brand-green flex items-center justify-center mx-auto">
          <i class="ph-bold ph-check text-2xl"></i>
        </div>
        <div class="funnel-result-body space-y-5">
          <h3 class="text-2xl font-semibold text-ink">{title}</h3>
          <p class="text-charcoal max-w-md mx-auto leading-relaxed">{resCopy.desc}</p>
          <div class="pt-2">
            <a
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              class="press-cta hover-lift inline-flex items-center justify-center gap-2 bg-brand-green text-primary font-semibold rounded-lg py-3 px-6 text-base"
            >
              {resultType === "whatsapp" ? (
                <i class="ph-fill ph-whatsapp-logo text-xl" aria-hidden="true"></i>
              ) : (
                <i class="ph-bold ph-calendar-check text-lg"></i>
              )}
              {resCopy.cta}
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Barra de progreso */}
      <div class="mb-6">
        <div class="flex items-center justify-between text-xs font-medium text-charcoal mb-2">
          <span>{progressText}</span>
          {step > 1 && (
            <button
              type="button"
              onClick={() => {
                setErrorMsg("");
                goToStep(Math.max(1, step - 1));
              }}
              class="inline-flex items-center gap-1 hover:text-ink transition-colors cursor-pointer"
            >
              <i class="ph-bold ph-arrow-left"></i>
              {copy.steps.back}
            </button>
          )}
        </div>
        <div class="w-full h-1.5 bg-hairline rounded-full overflow-hidden">
          <div
            class="h-full bg-brand-green transition-all duration-300"
            style={{ width: `${(step / 5) * 100}%` }}
          />
        </div>
      </div>

      {/* PASO 1: Contacto */}
      {step === 1 && (
        <form
          key="step-1"
          data-direction={direction}
          onSubmit={handleStep1Submit}
          class="funnel-step-enter space-y-4"
        >
          <div>
            <label class="block text-sm font-medium text-ink mb-1.5" for="lead-name">
              {copy.step1.nameLabel} <span class="text-brand-error">*</span>
            </label>
            <input
              id="lead-name"
              type="text"
              required
              value={name}
              onInput={(e) => setName((e.target as HTMLInputElement).value)}
              placeholder={copy.step1.namePlaceholder}
              class={inputClass}
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-ink mb-1.5" for="lead-contact">
              {copy.step1.contactLabel} <span class="text-brand-error">*</span>
            </label>
            <div class="flex gap-2">
              {contactMode === "phone" && (
                <select
                  aria-label="Lada"
                  value={countryCode}
                  onChange={(e) => setCountryCode((e.target as HTMLSelectElement).value)}
                  class="funnel-prefix-enter bg-canvas text-ink border border-hairline rounded-md px-2.5 h-11 text-sm outline-none focus:border-brand-green shrink-0"
                >
                  {COUNTRY_CODES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.label}
                    </option>
                  ))}
                </select>
              )}
              <input
                id="lead-contact"
                type={contactMode === "email" ? "email" : "text"}
                inputMode={contactMode === "phone" ? "tel" : "email"}
                required
                value={contactRaw}
                onInput={(e) => handleContactInput((e.target as HTMLInputElement).value)}
                placeholder={copy.step1.contactPlaceholder}
                class={inputClass}
              />
            </div>
          </div>

          {errorMsg && (
            <p role="alert" class="funnel-error-enter text-sm font-medium text-brand-error">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            class="press-cta hover-lift bg-brand-green text-primary font-semibold w-full rounded-lg py-3 px-6 text-sm disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
          >
            {loading ? (
              <i class="ph-bold ph-circle-notch animate-spin text-base"></i>
            ) : (
              <>
                {copy.steps.start}
                <i class="ph-bold ph-arrow-right"></i>
              </>
            )}
          </button>
        </form>
      )}

      {/* PASO 2: Intención principal */}
      {step === 2 && (
        <div key="step-2" data-direction={direction} class="funnel-step-enter space-y-3">
          <h3 class="text-lg font-semibold text-ink mb-4">{copy.step2.question}</h3>
          {(Object.keys(copy.step2.options) as Branch[]).map((key) => {
            const opt = copy.step2.options[key];
            const selected = branch === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setBranch(key);
                  setContextOption("");
                  setNotes("");
                  goToStep(3);
                }}
                class={`press-option w-full text-left p-4 rounded-lg border cursor-pointer ${
                  selected
                    ? "border-brand-green bg-brand-green/5"
                    : "border-hairline hover:border-brand-green/60 bg-canvas"
                }`}
              >
                <div class="font-medium text-ink">{opt.title}</div>
                <div class="text-sm text-charcoal mt-0.5">{opt.desc}</div>
              </button>
            );
          })}
        </div>
      )}

      {/* PASO 3: Contexto dinámico */}
      {step === 3 && branch && (
        <div key="step-3" data-direction={direction} class="funnel-step-enter space-y-3">
          <h3 class="text-lg font-semibold text-ink mb-4">{copy.step3[branch].question}</h3>
          {copy.step3[branch].options.map((opt) => {
            const selected = contextOption === opt.id;
            const hasNotes = branch === "custom_software" || branch === "tech_capabilities";
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setContextOption(opt.id);
                  if (!hasNotes) goToStep(4);
                }}
                class={`press-option w-full text-left p-4 rounded-lg border cursor-pointer ${
                  selected
                    ? "border-brand-green bg-brand-green/5"
                    : "border-hairline hover:border-brand-green/60 bg-canvas"
                }`}
              >
                <span class="font-medium text-ink">{opt.label}</span>
              </button>
            );
          })}

          {(branch === "custom_software" || branch === "tech_capabilities") && (
            <div class="pt-2 space-y-3">
              <textarea
                value={notes}
                onInput={(e) => setNotes((e.target as HTMLTextAreaElement).value)}
                placeholder={copy.step3[branch].notesPlaceholder}
                class="w-full bg-canvas text-ink border border-hairline rounded-md p-3 h-24 text-sm outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 resize-none"
              />
              <button
                type="button"
                disabled={!contextOption}
                onClick={() => goToStep(4)}
                class="press-cta hover-lift bg-brand-green text-primary font-semibold w-full rounded-lg py-3 px-6 text-sm disabled:opacity-40 cursor-pointer"
              >
                {copy.steps.next}
              </button>
            </div>
          )}
        </div>
      )}

      {/* PASO 4: Urgencia */}
      {step === 4 && (
        <div key="step-4" data-direction={direction} class="funnel-step-enter space-y-3">
          <h3 class="text-lg font-semibold text-ink mb-4">{copy.step4.question}</h3>
          {copy.step4.options.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => {
                setUrgency(opt.id);
                goToStep(5);
              }}
              class={`press-option w-full text-left p-4 rounded-lg border cursor-pointer ${
                urgency === opt.id
                  ? "border-brand-green bg-brand-green/5"
                  : "border-hairline hover:border-brand-green/60 bg-canvas"
              }`}
            >
              <span class="font-medium text-ink">{opt.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* PASO 5: Presupuesto dinámico */}
      {step === 5 && (
        <div key="step-5" data-direction={direction} class="funnel-step-enter space-y-3">
          <h3 class="text-lg font-semibold text-ink mb-4">{copy.step5.question}</h3>
          {budgetRanges.map((opt) => (
            <button
              key={opt.id}
              type="button"
              disabled={loading}
              onClick={() => handleFinish(opt.id)}
              class="press-option w-full text-left p-4 rounded-lg border border-hairline hover:border-brand-green/60 bg-canvas disabled:opacity-50 flex items-center justify-between cursor-pointer"
            >
              <span class="font-medium text-ink">{opt.label}</span>
              {loading && budget === opt.id && (
                <i class="ph-bold ph-circle-notch animate-spin text-brand-green"></i>
              )}
            </button>
          ))}
          {errorMsg && (
            <p role="alert" class="funnel-error-enter text-sm font-medium text-brand-error pt-2">
              {errorMsg}
            </p>
          )}
        </div>
      )}
    </div>
  );
}