import { tokenize } from './tokenizer.js';

/**
 * 解析 curl 命令。
 * @param {string} cmd
 * @returns {{url:string, method:string, headers:Record<string,string>, body:string|null}|null}
 */
export function parseCurl(cmd) {
  cmd = cmd.replace(/\\\s*\n\s*/g, ' ').trim();
  const tokens = tokenize(cmd);
  if (tokens[0] !== 'curl') return null;

  let url = '';
  let method = 'GET';
  const headers = {};
  let body = null;
  let hasData = false;
  let hasExplicitMethod = false;

  for (let i = 1; i < tokens.length; i++) {
    const t = tokens[i];

    if (t === '-X' || t === '--request') {
      method = tokens[++i] || 'GET';
      hasExplicitMethod = true;
    } else if (t === '-H' || t === '--header') {
      const h = tokens[++i] || '';
      const idx = h.indexOf(':');
      if (idx > 0) {
        headers[h.slice(0, idx).trim()] = h.slice(idx + 1).trim();
      }
    } else if (t === '-d' || t === '--data' || t === '--data-raw' || t === '--data-binary') {
      body = tokens[++i];
      hasData = true;
    } else if (t.startsWith('-d') && t.length > 2) {
      body = t.slice(2);
      hasData = true;
    } else if (t === '-F' || t === '--form') {
      body = tokens[++i];
      hasData = true;
      headers['Content-Type'] = headers['Content-Type'] || 'multipart/form-data';
    } else if (t === '-u' || t === '--user') {
      const auth = tokens[++i] || '';
      headers['Authorization'] = 'Basic ' + btoa(auth);
    } else if (t === '-b' || t === '--cookie') {
      headers['Cookie'] = tokens[++i];
    } else if (t === '-A' || t === '--user-agent') {
      headers['User-Agent'] = tokens[++i];
    } else if (t === '-e' || t === '--referer') {
      headers['Referer'] = tokens[++i];
    } else if (t === '--compressed') {
      headers['Accept-Encoding'] = headers['Accept-Encoding'] || 'gzip, deflate, br';
    } else if (!t.startsWith('-') && !url) {
      url = t;
    }
  }

  if (hasData && method === 'GET' && !hasExplicitMethod) {
    method = 'POST';
  }

  if (!url) return null;

  return {
    url,
    method: method.toUpperCase(),
    headers,
    body
  };
}
