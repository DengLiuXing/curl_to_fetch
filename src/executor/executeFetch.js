/**
 * 在页面内执行 fetch 请求。
 * @param {{url:string, method:string, headers:Record<string,string>, body:string|null}} parsed
 * @param {string|null} fileBody
 * @param {string} encoding
 * @returns {Promise<{ok:boolean, status:number, statusText:string, headers:string, body:string, error?:string}>}
 */
export async function executeFetch(parsed, fileBody = null, encoding = 'utf-8') {
  const init = {
    method: parsed.method,
    headers: parsed.headers
  };

  if (parsed.body !== null) {
    init.body = fileBody !== null ? fileBody : parsed.body;
  }

  const r = await fetch(parsed.url, init);

  let headStr = `HTTP ${r.status} ${r.statusText}\n\n`;
  r.headers.forEach((v, k) => {
    headStr += `${k}: ${v}\n`;
  });

  const buf = await r.arrayBuffer();
  let text;
  try {
    text = new TextDecoder(encoding).decode(buf);
  } catch {
    text = new TextDecoder('utf-8').decode(buf);
  }

  try {
    text = JSON.stringify(JSON.parse(text), null, 2);
  } catch {}

  return {
    ok: r.ok,
    status: r.status,
    statusText: r.statusText,
    headers: headStr,
    body: text
  };
}
