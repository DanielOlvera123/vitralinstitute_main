import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";

const SOLUTIONS = [
  {
    id: "salud",
    name: "Salud",
    description:
      "Ciencia aplicada al desarrollo de infraestructura clínica y soluciones médicas especializadas.",
  },
  {
    id: "geomatica",
    name: "Geomática",
    description:
      "Validación LiDAR, fotogrametría y transformaciones geoespaciales para análisis territorial de precisión.",
  },
] as const;

export default defineTool({
  name: "list_solutions",
  title: "List Vitral Institute solutions",
  description:
    "List the industry solutions offered by Vitral Institute with a short description of each.",
  inputSchema: {},
  annotations: {
    readOnlyHint: true,
    idempotentHint: true,
    openWorldHint: false,
  },
  handler: () => ({
    content: [{ type: "text", text: JSON.stringify(SOLUTIONS, null, 2) }],
    structuredContent: { solutions: SOLUTIONS },
  }),
});

export const _solutions = SOLUTIONS;
