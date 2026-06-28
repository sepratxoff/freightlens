exports.handler = async (event) => {
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json",
  };

  const API_KEY = process.env.FMCSA_API_KEY;
  if (!API_KEY) {
    return { statusCode: 500, headers, body: JSON.stringify({ error: "API key not configured." }) };
  }

  const { type, value } = event.queryStringParameters || {};
  if (!type || !value) {
    return { statusCode: 400, headers, body: JSON.stringify({ error: "Missing type or value parameter." }) };
  }

  const BASE = "https://mobile.fmcsa.dot.gov/qc/services";
  let urls = [];

  if (type === "dot") {
    urls = [
      `${BASE}/carriers/${value}?webKey=${API_KEY}`,
      `${BASE}/carriers/${value}/authority?webKey=${API_KEY}`,
      `${BASE}/carriers/${value}/cargo-carried?webKey=${API_KEY}`,
      `${BASE}/carriers/${value}/operation-classification?webKey=${API_KEY}`,
    ];
  } else if (type === "mc") {
    urls = [`${BASE}/carriers/docket-number/${value}?webKey=${API_KEY}`];
  } else if (type === "name") {
    urls = [`${BASE}/carriers/name/${encodeURIComponent(value)}?webKey=${API_KEY}`];
  } else {
    return { statusCode: 400, headers, body: JSON.stringify({ error: "Invalid type. Use dot, mc, or name." }) };
  }

  try {
    const responses = await Promise.all(urls.map(u => fetch(u)));
    const jsons = await Promise.all(responses.map(r => r.json()));

    if (type === "dot") {
      const [carrier, authority, cargo, opClass] = jsons;
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          carrier: carrier?.content?.carrier || null,
          authority: authority?.content?.authority || null,
          cargo: cargo?.content?.cargoCarried || [],
          operationClassification: opClass?.content?.operationClassification || [],
        }),
      };
    } else if (type === "mc") {
      const carrier = jsons[0]?.content?.carrier;
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({ carrier: carrier || null }),
      };
    } else {
      const list = jsons[0]?.content?.carrier || [];
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({ results: Array.isArray(list) ? list : [list] }),
      };
    }
  } catch (err) {
    return { statusCode: 502, headers, body: JSON.stringify({ error: "Failed to fetch from FMCSA.", detail: err.message }) };
  }
};
