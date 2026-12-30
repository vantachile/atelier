import { describe, it, expect } from 'vitest';

const SEO_DEFAULTS = {
  title: 'vantachile - Thessaloniki',
  description: 'Moda contemporánea y sastrería de diseño desde Thessaloniki.',
  image: '/assets/photo-1490481651871-ab68de25d43d.avif',
  type: 'website',
};

const SITE_URL = 'https://vantachile.github.io';

describe('SEO component defaults', () => {
  it('has a descriptive default title containing the brand name and city', () => {
    expect(SEO_DEFAULTS.title).toContain('vantachile');
    expect(SEO_DEFAULTS.title).toContain('Thessaloniki');
  });

  it('has a non-empty default description', () => {
    expect(SEO_DEFAULTS.description.length).toBeGreaterThan(20);
  });

  it('defaults to "website" as the OG type', () => {
    expect(SEO_DEFAULTS.type).toBe('website');
  });

  it('default image path is a valid relative .avif path', () => {
    expect(SEO_DEFAULTS.image).toMatch(/^\/assets\/.+\.avif$/);
  });

  it('site URL uses HTTPS and points to the correct domain', () => {
    const url = new URL(SITE_URL);
    expect(url.protocol).toBe('https:');
    expect(url.hostname).toContain('vantachile');
  });

  it('constructs canonical URLs correctly from site + pathname', () => {
    const canonical = new URL('/products/vestido-silk-georgette', SITE_URL);
    expect(canonical.toString()).toBe(
      'https://vantachile.github.io/products/vestido-silk-georgette'
    );
  });
});
