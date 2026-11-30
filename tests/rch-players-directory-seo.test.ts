import { describe, expect, it } from 'vitest';
import fs from 'node:fs';

describe('player directory SEO fallback', () => {
  it('noindexes the public directory when its data source cannot be verified', () => {
    const source = fs.readFileSync('src/app/players/page.tsx', 'utf8');
    expect(source).toContain('export async function generateMetadata(): Promise<Metadata>');
    expect(source).toContain("robots: { index: false, follow: true }");
    expect(source).toContain("client.from('public_players').select('id').limit(1)");
  });
});
