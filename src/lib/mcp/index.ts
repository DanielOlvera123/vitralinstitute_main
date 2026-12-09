import { defineMcp } from "@lovable.dev/mcp-js";
import getInstituteInfo from "./tools/get-institute-info";
import listSolutions from "./tools/get-solutions";

export default defineMcp({
  name: "vitral-institute-mcp",
  title: "Vitral Institute MCP",
  version: "0.1.0",
  instructions:
    "Public MCP server for Vitral Institute — an applied science institute. Use `get_institute_info` for a short overview of the institute, and `list_solutions` to enumerate the industry solutions (Salud, Geomática).",
  tools: [getInstituteInfo, listSolutions],
});
