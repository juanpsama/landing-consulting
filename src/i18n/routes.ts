// src/i18n/routes.ts
import type { Lang } from "./ui";

export type ServiceId =
	| "custom_software"
	| "erp"
	| "platforms"
	| "tech_capabilities";

export type LegalId = "privacy" | "cookies" | "tos";

export const SERVICE_SLUGS: Record<ServiceId, Record<Lang, string>> = {
	custom_software: {
		es: "software-a-medida",
		en: "custom-software",
	},
	erp: {
		es: "odoo",
		en: "odoo",
	},
	platforms: {
		es: "web-y-ecommerce",
		en: "web-and-ecommerce",
	},
	tech_capabilities: {
		es: "integraciones-y-bi",
		en: "integrations-and-bi",
	},
};

export const LEGAL_SLUGS: Record<LegalId, Record<Lang, string>> = {
	privacy: {
		es: "aviso-de-privacidad",
		en: "privacy-policy",
	},
	cookies: {
		es: "politica-de-cookies",
		en: "cookie-policy",
	},
	tos: {
		es: "terminos-y-condiciones",
		en: "terms-of-service",
	},
};

export function getServicePath(id: ServiceId, lang: Lang): string {
	const segment = lang === "en" ? "services" : "servicios";
	return `/${lang}/${segment}/${SERVICE_SLUGS[id][lang]}`;
}

export function getLegalPath(id: LegalId, lang: Lang): string {
	return `/${lang}/legal/${LEGAL_SLUGS[id][lang]}`;
}

export function getServiceIdBySlug(lang: Lang, slug: string): ServiceId | null {
	for (const id of Object.keys(SERVICE_SLUGS) as ServiceId[]) {
		if (SERVICE_SLUGS[id][lang] === slug) {
			return id;
		}
	}
	return null;
}

export function getLegalIdBySlug(lang: Lang, slug: string): LegalId | null {
	for (const id of Object.keys(LEGAL_SLUGS) as LegalId[]) {
		if (LEGAL_SLUGS[id][lang] === slug) {
			return id;
		}
	}
	return null;
}

/**
 * Given any pathname (with or without trailing slash, without base prefix),
 * returns the translated equivalent path for targetLang.
 */
export function resolveLocalizedPath(pathname: string, targetLang: Lang): string {
	const normalized = pathname.replace(/\/+$/, "") || "/";

	// 1. Check service routes: /es/servicios/:slug or /en/services/:slug
	const serviceMatch = normalized.match(/^\/(es|en)\/(servicios|services)\/([^/]+)$/);
	if (serviceMatch) {
		const sourceLang = serviceMatch[1] as Lang;
		const slug = serviceMatch[3];
		const serviceId = getServiceIdBySlug(sourceLang, slug);
		if (serviceId) {
			return getServicePath(serviceId, targetLang);
		}
	}

	// 2. Check legal routes: /(es|en)/legal/:slug
	const legalMatch = normalized.match(/^\/(es|en)\/legal\/([^/]+)$/);
	if (legalMatch) {
		const sourceLang = legalMatch[1] as Lang;
		const slug = legalMatch[2];
		const legalId = getLegalIdBySlug(sourceLang, slug);
		if (legalId) {
			return getLegalPath(legalId, targetLang);
		}
	}

	// 3. Default prefix swap for standard routes
	const localeMatch = normalized.match(/^\/(es|en)(\/.*)?$/);
	if (localeMatch) {
		const rest = localeMatch[2] || "/";
		return `/${targetLang}${rest === "/" ? "/" : rest}`;
	}

	// Root "/" or unprefixed path
	return normalized === "/" ? `/${targetLang}/` : `/${targetLang}${normalized}`;
}
