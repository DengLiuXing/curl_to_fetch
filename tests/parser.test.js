import { describe, it, expect, beforeAll } from 'vitest';
import { tokenize, parseCurl } from '../src/parser/index.js';

beforeAll(() => {
  globalThis.btoa = (str) => Buffer.from(str).toString('base64');
});

describe('tokenizer', () => {
  it('splits plain tokens', () => {
    expect(tokenize('curl https://example.com')).toEqual([
      'curl',
      'https://example.com'
    ]);
  });

  it('handles single quotes', () => {
    expect(tokenize("curl 'https://example.com' -H 'Accept: json'")).toEqual([
      'curl',
      'https://example.com',
      '-H',
      'Accept: json'
    ]);
  });

  it('handles double quotes with escapes', () => {
    expect(tokenize('curl "https://example.com" -H "X: \\"quoted\\""')).toEqual([
      'curl',
      'https://example.com',
      '-H',
      'X: "quoted"'
    ]);
  });

  it('handles line continuation', () => {
    expect(tokenize('curl \\\n  https://example.com')).toEqual([
      'curl',
      'https://example.com'
    ]);
  });
});

describe('parseCurl', () => {
  it('parses a simple GET', () => {
    const result = parseCurl('curl https://example.com');
    expect(result).toEqual({
      url: 'https://example.com',
      method: 'GET',
      headers: {},
      body: null
    });
  });

  it('parses headers and explicit method', () => {
    const result = parseCurl("curl -X PUT https://api.example.com/items/1 -H 'Content-Type: application/json'");
    expect(result).toMatchObject({
      url: 'https://api.example.com/items/1',
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' }
    });
  });

  it('defaults POST when -d is used without -X', () => {
    const result = parseCurl("curl -d 'name=value' https://example.com");
    expect(result).toMatchObject({
      url: 'https://example.com',
      method: 'POST',
      body: 'name=value'
    });
  });

  it('keeps GET when -X GET is used with -d', () => {
    const result = parseCurl("curl -X GET -d 'name=value' https://example.com");
    expect(result.method).toBe('GET');
  });

  it('parses -u basic auth', () => {
    const result = parseCurl("curl -u user:pass https://example.com");
    expect(result.headers['Authorization']).toBe('Basic ' + btoa('user:pass'));
  });

  it('sets multipart content-type for -F', () => {
    const result = parseCurl("curl -F 'file=@a.txt' https://example.com");
    expect(result.headers['Content-Type']).toBe('multipart/form-data');
    expect(result.body).toBe('file=@a.txt');
  });

  it('returns null for non-curl commands', () => {
    expect(parseCurl('wget https://example.com')).toBeNull();
  });

  it('returns null when url is missing', () => {
    expect(parseCurl('curl -H "X: y"')).toBeNull();
  });
});
