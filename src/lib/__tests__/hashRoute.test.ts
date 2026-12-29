import { describe, expect, it } from 'vitest';
import { buildHashHref, parseHashRoute } from '../hashRoute';

describe('hashRoute parser', () => {
  it('defaults empty or unknown hashes to /', () => {
    expect(parseHashRoute('')).toEqual({ path: '/', anchor: null });
    expect(parseHashRoute('#')).toEqual({ path: '/', anchor: null });
    expect(parseHashRoute('#/')).toEqual({ path: '/', anchor: null });
    expect(parseHashRoute('#/khong-ton-tai')).toEqual({ path: '/', anchor: null });
  });

  it('parses valid routes with trailing slashes or anchors', () => {
    expect(parseHashRoute('#/backpack')).toEqual({ path: '/', anchor: null });
    expect(parseHashRoute('#/promise')).toEqual({ path: '/', anchor: null });
    expect(parseHashRoute('#/blindbox')).toEqual({ path: '/blindbox', anchor: null });
    expect(parseHashRoute('#/questions/')).toEqual({ path: '/questions', anchor: null });
    expect(parseHashRoute('#/dass-21/')).toEqual({ path: '/', anchor: null });
    expect(parseHashRoute('#/handbook#support')).toEqual({ path: '/handbook', anchor: 'support' });
    expect(parseHashRoute('#/stats')).toEqual({ path: '/stats', anchor: null });
    expect(parseHashRoute('#/masks')).toEqual({ path: '/', anchor: null });
    expect(parseHashRoute('#/qr')).toEqual({ path: '/', anchor: null });
  });

  it('builds clean hash hrefs', () => {
    expect(buildHashHref('/')).toBe('#/');
    expect(buildHashHref('/blindbox')).toBe('#/blindbox');
    expect(buildHashHref('/questions')).toBe('#/questions');
    expect(buildHashHref('/handbook', 'support')).toBe('#/handbook#support');
  });
});
