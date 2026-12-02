// Coffee reviews, guides and products are authored as markdown (.svx) files with
// frontmatter in src/lib/content/coffee/reviews, src/lib/content/coffee/guides and
// src/lib/content/coffee/products.
// Metadata is loaded eagerly (cheap, small), while the rendered component for a
// single entry is loaded on demand. Both are listed newest first.
// The recommended videos and channels live in ./coffee/videos.js.
import { isVisible } from './drafts.js';

const reviewMeta = import.meta.glob('/src/lib/content/coffee/reviews/*.svx', { eager: true });
const reviewComponents = import.meta.glob('/src/lib/content/coffee/reviews/*.svx');
// Guides that belong to a series live in a subfolder named for the series
// (guides/<series>/<slug>.svx, served at /coffee/guides/<series>/<slug>/), and
// standalone guides sit directly in guides/ (served at /coffee/guides/<slug>/).
const guideMeta = import.meta.glob('/src/lib/content/coffee/guides/**/*.svx', { eager: true });
const guideComponents = import.meta.glob('/src/lib/content/coffee/guides/**/*.svx');
const productMeta = import.meta.glob('/src/lib/content/coffee/products/*.svx', { eager: true });
const productComponents = import.meta.glob('/src/lib/content/coffee/products/*.svx');

/** @param {string} path */
function slugFromPath(path) {
	return (path.split('/').pop() ?? '').replace(/\.svx$/, '');
}

/**
 * @template {Record<string, any>} [Extra={}]
 * @param {Record<string, any>} metaModules
 * @param {(path: string) => Extra} [extra] adds fields worked out from the file path
 * @returns {Array<{ slug: string } & Extra & Record<string, any>>}
 */
function getAll(metaModules, extra) {
	return Object.entries(metaModules)
		.filter(([, mod]) => isVisible(mod.metadata))
		.map(([path, mod]) => ({
			slug: slugFromPath(path),
			...mod.metadata,
			.../** @type {Extra} */ (extra?.(path) ?? {})
		}))
		.sort(
			// Newest first. Entries from the same day that belong to a series (see the
			// guide template) keep their `part` order, with the overview (part 0) first.
			(a, b) =>
				new Date(b.date).getTime() - new Date(a.date).getTime() || (a.part ?? 0) - (b.part ?? 0)
		);
}

/**
 * @param {Record<string, any>} metaModules
 * @returns {string[]}
 */
function getSlugs(metaModules) {
	return Object.entries(metaModules)
		.filter(([, mod]) => isVisible(mod.metadata))
		.map(([path]) => slugFromPath(path));
}

/**
 * @param {Record<string, () => Promise<any>>} componentModules
 * @param {string} folder
 * @param {string} slug
 */
async function loadOne(componentModules, folder, slug) {
	const importModule = componentModules[`/src/lib/content/coffee/${folder}/${slug}.svx`];
	if (!importModule) return null;

	const mod = await importModule();
	if (!isVisible(mod.metadata)) return null;

	return { slug, meta: mod.metadata, Content: mod.default };
}

export const getAllCoffeeReviews = () => getAll(reviewMeta);
export const getCoffeeReviewSlugs = () => getSlugs(reviewMeta);
/** @param {string} slug */
export const loadCoffeeReview = (slug) => loadOne(reviewComponents, 'reviews', slug);

const GUIDES_DIR = '/src/lib/content/coffee/guides/';

/**
 * The series folder a guide lives in, or null for a standalone guide.
 * @param {string} path
 */
function seriesIdFromPath(path) {
	const parts = path.slice(GUIDES_DIR.length).split('/');
	return parts.length > 1 ? parts[0] : null;
}

/** @typedef {{ slug: string, seriesId: string | null } & Record<string, any>} CoffeeGuide */

/** @returns {CoffeeGuide[]} */
export function getAllCoffeeGuides() {
	return getAll(guideMeta, (path) => ({ seriesId: seriesIdFromPath(path) }));
}

/**
 * Every guide series, newest first (by its most recent guide). Within a series the
 * overview (part 0) leads and the rest follow in part order. The display name is the
 * guides' `series` frontmatter, falling back to a tidied-up folder name.
 */
export function getCoffeeGuideSeries() {
	/** @type {Map<string, CoffeeGuide[]>} */
	const byId = new Map();
	for (const guide of getAllCoffeeGuides()) {
		if (!guide.seriesId) continue;
		if (!byId.has(guide.seriesId)) byId.set(guide.seriesId, []);
		byId.get(guide.seriesId)?.push(guide);
	}

	return [...byId].map(([id, entries]) => {
		const sorted = [...entries].sort((a, b) => (a.part ?? 0) - (b.part ?? 0));
		const overview = sorted.find((g) => !g.part) ?? null;
		const name =
			(overview ?? sorted[0]).series ?? id.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());
		return { id, name, overview, guides: sorted, parts: sorted.filter((g) => g !== overview) };
	});
}

/** @param {string} id */
export const getCoffeeGuideSeriesById = (id) =>
	getCoffeeGuideSeries().find((s) => s.id === id) ?? null;

/** Guides that aren't part of a series, newest first. */
export const getStandaloneCoffeeGuides = () => getAllCoffeeGuides().filter((g) => !g.seriesId);

/**
 * @param {string | null} seriesId
 * @param {string} slug
 */
export async function loadCoffeeGuide(seriesId, slug) {
	const folder = seriesId ? `guides/${seriesId}` : 'guides';
	const guide = await loadOne(guideComponents, folder, slug);
	return guide && { ...guide, seriesId };
}

export const getAllCoffeeProducts = () => getAll(productMeta);
export const getCoffeeProductSlugs = () => getSlugs(productMeta);
/** @param {string} slug */
export const loadCoffeeProduct = (slug) => loadOne(productComponents, 'products', slug);
