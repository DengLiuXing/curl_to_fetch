import { escapeTemplateString } from '../utils/escape.js';

/**
 * 根据解析结果生成可复制的 fetch 代码字符串。
 * @param {{url:string, method:string, headers:Record<string,string>, body:string|null}} parsed
 * @param {string|null} fileBody 如果 body 是 @文件名 且已加载文件，传入文件内容
 * @returns {string}
 */
export function generateFetch(parsed, fileBody = null) {
  const lines = [];
  lines.push(`fetch("${parsed.url}", {`);
  lines.push(`  method: "${parsed.method}",`);

  const headerKeys = Object.keys(parsed.headers);
  if (headerKeys.length || parsed.body) {
    lines.push('  headers: {');
    headerKeys.forEach(k => {
      lines.push(`    "${k}": "${parsed.headers[k]}",`);
    });
    lines.push('  },');
  }

  if (parsed.body !== null) {
    if (fileBody !== null) {
      lines.push(`  body: \`${escapeTemplateString(fileBody)}\`,`);
    } else if (typeof parsed.body === 'string' && parsed.body.startsWith('@')) {
      lines.push(`  // 本地文件 ${parsed.body.slice(1)} 需要先通过"选择文件"加载，再执行 fetch`);
      lines.push(`  body: \`${escapeTemplateString(parsed.body)}\`,`);
    } else {
      try {
        JSON.parse(parsed.body);
        lines.push(`  body: JSON.stringify(${parsed.body}),`);
      } catch {
        lines.push(`  body: \`${parsed.body.replace(/`/g, '\\`')}\`,`);
      }
    }
  }

  lines.push('})');
  lines.push('  .then(r => r.text())');
  lines.push('  .then(data => console.log(data))');
  lines.push('  .catch(err => console.error(err));');

  return lines.join('\n');
}
