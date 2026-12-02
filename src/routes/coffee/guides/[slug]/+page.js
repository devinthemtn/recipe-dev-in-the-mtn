import { error, redirect } from '@sveltejs/kit';
import { coffeeGuideHref } from '$lib/coffeeGuideHref.js';
import {
	getAllCoffeeGuides,
	getCoffeeGuideSeries,
	getCoffeeGuideSeriesById,
	loadCoffeeGuide
} from '$lib/content/coffee.js';

// /coffee/guides/<slug>/ is one of three things:
// - a series page, listing the guides in guides/<slug>/ (the folder wins if a
//   guide in it happens to share its name, like brewing-basics/brewing-basics);
// - a standalone guide, from guides/<slug>.svx;
// - the old flat URL of a guide that's now in a series folder, which redirects
//   to /coffee/guides/<series>/<slug>/ so existing links keep working.
export const prerender = true;

export function entries() {
	const slugs = new Set([
		...getCoffeeGuideSeries().map((s) => s.id),
		...getAllCoffeeGuides().map((g) => g.slug)
	]);
	return [...slugs].map((slug) => ({ slug }));
}

export async function load({ params }) {
	const series = getCoffeeGuideSeriesById(params.slug);
	if (series) {
		return { kind: /** @type {const} */ ('series'), series, meta: { title: series.name } };
	}

	const guide = getAllCoffeeGuides().find((g) => g.slug === params.slug);
	// The trailing slash matches trailingSlash: 'always', so static hosts serve the
	// target's index.html directly.
	if (guide?.seriesId) redirect(308, `${coffeeGuideHref(guide)}/`);

	const standalone = guide && (await loadCoffeeGuide(null, params.slug));
	if (!standalone) error(404, 'Guide not found');
	return { kind: /** @type {const} */ ('guide'), ...standalone, series: null };
}
