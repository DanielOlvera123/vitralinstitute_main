import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";

const LANG = z.enum(["es", "en"]);

const INFO = {
  es: {
    name: "Vitral Institute",
    tagline: "Transformando Conocimiento en Soluciones.",
    focus: [
      "Instituto de ciencia aplicada",
      "Innovación seria, moderna y profesional",
      "Áreas: Salud y Geomática",
    ],
    website: "https://vitralinstitute.com",
  },
  en: {
    name: "Vitral Institute",
    tagline: "Transforming Knowledge into Solutions.",
    focus: [
      "Applied science institute",
      "Serious, modern and professional innovation",
      "Areas: Health and Geomatics",
    ],
    website: "https://vitralinstitute.com",
  },
} as const;

export default defineTool({
  name: "get_institute_info",
  title: "Get Vitral Institute overview",
  description:
    "Return a short public overview of Vitral Institute (name, tagline, focus areas, website) in Spanish or English.",
  inputSchema: {
    language: LANG.optional().describe("Preferred language: 'es' or 'en'. Defaults to 'es'."),
  },
  annotations: {
    readOnlyHint: true,
    idempotentHint: true,
    openWorldHint: false,
  },
  handler: ({ language }) => {
    const lang = language ?? "es";
    const info = INFO[lang];
    return {
      content: [{ type: "text", text: JSON.stringify(info, null, 2) }],
      structuredContent: { info },
    };
  },
});
