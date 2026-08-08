/**
 * 把 curl 命令字符串拆分成 token 数组。
 * 支持：单引号、双引号、$'...'、续行符。
 */
export function tokenize(cmd) {
  cmd = cmd.replace(/\\\s*\n\s*/g, ' ');
  const tokens = [];
  let i = 0;

  while (i < cmd.length) {
    while (i < cmd.length && /\s/.test(cmd[i])) i++;
    if (i >= cmd.length) break;

    if (cmd[i] === "'") {
      let s = '';
      i++;
      while (i < cmd.length && cmd[i] !== "'") s += cmd[i++];
      i++;
      tokens.push(s);
    } else if (cmd[i] === '"') {
      let s = '';
      i++;
      while (i < cmd.length && cmd[i] !== '"') {
        if (cmd[i] === '\\' && i + 1 < cmd.length) {
          s += cmd[++i];
        } else {
          s += cmd[i];
        }
        i++;
      }
      i++;
      tokens.push(s);
    } else if (cmd[i] === '$' && i + 1 < cmd.length && cmd[i + 1] === "'") {
      let s = '';
      i += 2;
      while (i < cmd.length && cmd[i] !== "'") s += cmd[i++];
      i++;
      tokens.push(s);
    } else {
      let s = '';
      while (i < cmd.length && !/\s/.test(cmd[i])) s += cmd[i++];
      tokens.push(s);
    }
  }

  return tokens;
}
