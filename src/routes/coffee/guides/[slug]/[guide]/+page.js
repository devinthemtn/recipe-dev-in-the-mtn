import { error } from '@sveltejs/kit';
import {
	getAllCoffeeGuides,
	getCoffeeGuideSeriesById,
	loadCoffeeGuide
} from '$lib/content/coffee.js';

// A guide in a series: guides/<series>/<guide>.svx, at /coffee/guides/<series>/<guide>/.
export const prerender = true;

export function entries() {
	return getAllCoffeeGuides()
		.filter((g) => g.seriesId)
		.map((g) => ({ slug: /** @type {string} */ (g.seriesId), guide: g.slug }));
}

export async function load({ params }) {
	const series = getCoffeeGuideSeriesById(params.slug);
	const guide = series && (await loadCoffeeGuide(series.id, params.guide));
	if (!series || !guide) error(404, 'Guide not found');

	return {
		...guide,
		series: { id: series.id, name: series.name, guides: series.guides },
		// The series crumb shows the series' name instead of its folder name.
		crumbLabels: { [series.id]: series.name }
	};
}
