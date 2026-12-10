import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const head = readFileSync('src/app.html', 'utf8');
const manifest = JSON.parse(readFileSync('static/manifest.webmanifest', 'utf8'));

const link = (attrs: string) => new RegExp(`<link\\s[^>]*${attrs}[^>]*>`).exec(head)?.[0] ?? '';
const href = (tag: string) => /href="([^"]+)"/.exec(tag)?.[1];

// what a browser needs to take a file for an image: svg text, or the png and ico signatures
const isImage = (path: string, bytes: Buffer) =>
	path.endsWith('.svg')
		? bytes.toString('utf8', 0, 200).includes('<svg')
		: path.endsWith('.png')
			? bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))
			: path.endsWith('.ico')
				? bytes.readUInt16LE(0) === 0 && bytes.readUInt16LE(2) === 1
				: false;

describe('app icon', () => {
	it('Scenario: Icon files are served', () => {
		const hrefs = [...head.matchAll(/<link\s[^>]*rel="[^"]*icon[^"]*"[^>]*>/g)].map((m) => href(m[0])!);
		const paths = [...hrefs, ...manifest.icons.map((i: { src: string }) => i.src)];

		expect(paths.length).toBeGreaterThanOrEqual(5);
		for (const path of paths) {
			expect(existsSync(`static${path}`), path).toBe(true);
			expect(isImage(path, readFileSync(`static${path}`)), `${path} is an image`).toBe(true);
		}
	});

	it('Scenario: Head carries the icon links', () => {
		expect(href(link('rel="icon"[^>]*type="image/svg\\+xml"'))).toMatch(/\/favicon\.svg$/);
		expect(href(link('rel="icon"[^>]*sizes="32x32"'))).toMatch(/\/favicon\.ico$/);
		expect(href(link('rel="apple-touch-icon"'))).toMatch(/\/apple-touch-icon\.png$/);
		expect(href(link('rel="manifest"'))).toMatch(/\/manifest\.webmanifest$/);
		expect(/<meta\s+name="theme-color"\s+content="(#[0-9a-fA-F]{6})"/.exec(head)?.[1]).toBeTruthy();
	});

	it('the manifest names the app as people read it', () => {
		expect(manifest).toMatchObject({ name: "Rue's Cooking Hub", short_name: 'Cooking Hub', display: 'browser' });
	});
});
