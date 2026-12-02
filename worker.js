/**
 * MY FX BANK — Cloudflare Worker starter
 *
 * This version is a safe deployment/connection test.
 * It deliberately does NOT invent or estimate bank exchange rates.
 * Official bank quote sources and their parsing rules must be verified
 * before live rates are enabled.
 */

const BANKS = [
  "Maybank",
  "CIMB",
  "Public Bank",
  "RHB",
  "Hong Leong Bank",
  "AmBank",
  "Bank Islam",
  "Affin Bank"
];

function json(data, status = 200) {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "access-control-allow-origin": "*",
      "access-control-allow-methods": "GET, OPTIONS",
      "cache-control": "no-store"
    }
  });
}

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "access-control-allow-origin": "*",
          "access-control-allow-methods": "GET, OPTIONS",
          "access-control-allow-headers": "Content-Type"
        }
      });
    }

    if (request.method !== "GET") {
      return json({ ok: false, error: "Method not allowed. Use GET." }, 405);
    }

    if (url.pathname === "/" || url.pathname === "/health") {
      return json({
        ok: true,
        service: "MY FX BANK API",
        status: "worker_online",
        message: "Worker is online. Official bank rate sources are not connected yet.",
        banks: BANKS,
        rates_ready: false
      });
    }

    if (url.pathname === "/rates") {
      return json({
        ok: true,
        service: "MY FX BANK API",
        status: "sources_not_configured",
        updated_at: null,
        message: "No verified official bank quotes are available yet. No rates are estimated or fabricated.",
        currencies: ["USD/MYR", "USD/CNY", "MYR/CNY"],
        quote_types: ["cash", "tt"],
        sides: ["bank_buys", "bank_sells"],
        banks: BANKS,
        rates: []
      });
    }

    return json({
      ok: false,
      error: "Not found",
      available_endpoints: ["/health", "/rates"]
    }, 404);
  }
};
