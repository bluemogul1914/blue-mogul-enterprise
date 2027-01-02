/**
 * Portal CRM intake.
 *
 * Leads belong in the Blue Mogul Suite CRM (crm_leads) on portal.bluemogul.us.
 * That portal exposes lead creation as an MCP tool — `portal_create_lead` — and
 * this module is the one place the website talks to it, so the contact form no
 * longer depends on the chat gateway being up to record a lead.
 *
 * Credentials stay server-side: Cloudflare Access service token, never shipped
 * to the browser.
 */

const DEFAULT_MCP = "https://mcp-portal.bluemogul.us/mcp";

export interface PortalLead {
  name: string;
  email?: string;
  phone?: string;
  company?: string;
  notes?: string;
  serviceInterest?: string;
  source?: string;
  geography?: string;
}

export interface PortalLeadResult {
  ok: boolean;
  /** Lead id when the portal returns one, otherwise a short reason. */
  detail: string;
}

export function portalCrmConfigured(): boolean {
  return Boolean(
    process.env.CF_ACCESS_MCP_CLIENT_ID && process.env.CF_ACCESS_MCP_CLIENT_SECRET
  );
}

function buildArguments(lead: PortalLead): Record<string, string> {
  // Empty values are omitted rather than sent as null: the portal's zod schema
  // accepts optional strings but a null fails validation, and the tool then
  // returns an error payload with HTTP 200 — easy to mistake for success.
  const args: Record<string, string> = {
    name: lead.name.trim() || "Website contact form",
    source: lead.source?.trim() || "contact_form",
  };
  const optional: Array<[string, string | undefined]> = [
    ["email", lead.email],
    ["phone", lead.phone],
    ["company", lead.company],
    ["notes", lead.notes],
    ["service_interest", lead.serviceInterest],
    ["geography", lead.geography],
  ];
  for (const [key, value] of optional) {
    const trimmed = value?.trim();
    if (trimmed) args[key] = trimmed;
  }
  return args;
}

/** One JSON-RPC tools/call against the portal MCP (stateless streamable HTTP). */
async function callTool(tool: string, args: Record<string, string>): Promise<unknown> {
  const url = process.env.PORTAL_MCP_URL || DEFAULT_MCP;

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
      // Cloudflare answers 1010 to default runtime user agents on this endpoint.
      "User-Agent": "bm-website/1.0",
      "CF-Access-Client-Id": process.env.CF_ACCESS_MCP_CLIENT_ID as string,
      "CF-Access-Client-Secret": process.env.CF_ACCESS_MCP_CLIENT_SECRET as string,
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: { name: tool, arguments: args },
    }),
    signal: AbortSignal.timeout(15000),
  });

  const raw = await res.text();
  if (!res.ok) {
    throw new Error(`portal MCP HTTP ${res.status}`);
  }

  for (const line of raw.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed.startsWith("{")) continue;
    const msg = JSON.parse(trimmed);
    if (msg.error) throw new Error(msg.error.message || "portal MCP error");
    const result = msg.result || {};
    if (result.isError) {
      const text = result.content?.[0]?.text ?? "portal tool error";
      throw new Error(String(text).slice(0, 200));
    }
    const content = result.content?.[0];
    if (content?.type === "text") {
      try {
        return JSON.parse(content.text);
      } catch {
        return { raw: content.text };
      }
    }
    return result;
  }
  throw new Error("empty portal MCP response");
}

/**
 * Create a lead in the Portal CRM. Retries once — a single Cloudflare 403 or a
 * cold portal container should not lose a real enquiry.
 */
export async function createPortalLead(lead: PortalLead): Promise<PortalLeadResult> {
  if (!portalCrmConfigured()) {
    return { ok: false, detail: "portal CRM credentials not configured" };
  }

  let lastError = "";
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const result = (await callTool("portal_create_lead", buildArguments(lead))) as {
        lead?: { id?: string | number };
        id?: string | number;
      };
      const id = result?.lead?.id ?? result?.id;
      return { ok: true, detail: id ? `lead ${id}` : "lead created" };
    } catch (err) {
      lastError = err instanceof Error ? err.message : String(err);
      if (attempt === 1) await new Promise((r) => setTimeout(r, 400));
    }
  }
  return { ok: false, detail: lastError };
}
