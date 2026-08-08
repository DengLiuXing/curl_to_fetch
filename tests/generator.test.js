import { describe, it, expect } from 'vitest';
import { generateFetch } from '../src/generator/generateFetch.js';

describe('generateFetch', () => {
  it('generates a simple GET', () => {
    const code = generateFetch({
      url: 'https://example.com',
      method: 'GET',
      headers: {},
      body: null
    });
    expect(code).toContain('fetch("https://example.com", {');
    expect(code).toContain('method: "GET",');
    expect(code).toContain('.then(r => r.text())');
  });

  it('includes headers', () => {
    const code = generateFetch({
      url: 'https://example.com',
      method: 'GET',
      headers: { Accept: 'application/json' },
      body: null
    });
    expect(code).toContain('headers: {');
    expect(code).toContain('"Accept": "application/json",');
  });

  it('uses JSON.stringify for JSON body', () => {
    const code = generateFetch({
      url: 'https://example.com',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{"a":1}'
    });
    expect(code).toContain('body: JSON.stringify({"a":1}),');
  });

  it('uses template literal for plain text body', () => {
    const code = generateFetch({
      url: 'https://example.com',
      method: 'POST',
      headers: {},
      body: 'name=value'
    });
    expect(code).toContain('body: `name=value`,');
  });

  it('warns about unloaded file body', () => {
    const code = generateFetch({
      url: 'https://example.com',
      method: 'POST',
      headers: {},
      body: '@a.txt'
    });
    expect(code).toContain('// 本地文件 a.txt 需要先通过"选择文件"加载，再执行 fetch');
  });

  it('uses loaded file content', () => {
    const code = generateFetch({
      url: 'https://example.com',
      method: 'POST',
      headers: {},
      body: '@a.txt'
    }, 'hello world');
    expect(code).toContain('body: `hello world`,');
  });
});
