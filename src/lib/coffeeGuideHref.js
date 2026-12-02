import { resolve } from '$app/paths';

/**
 * The URL of a coffee guide: /coffee/guides/<series>/<slug>/ for a guide in a
 * series folder, or /coffee/guides/<slug>/ for a standalone one.
 * @param {{ slug: string, seriesId?: string | null }} guide
 */
export function coffeeGuideHref({ slug, seriesId }) {
	return seriesId
		? resolve('/coffee/guides/[slug]/[guide]', { slug: seriesId, guide: slug })
		: resolve('/coffee/guides/[slug]', { slug });
}

/** @param {string} seriesId */
export const coffeeGuideSeriesHref = (seriesId) =>
	resolve('/coffee/guides/[slug]', { slug: seriesId });
