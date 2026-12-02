// Blog posts are authored as markdown (.svx) files with frontmatter in
// src/lib/content/blog. Metadata is loaded eagerly (cheap, small),
// while the rendered component for a single post is loaded on demand.
import { isVisible } from './drafts.js';

/** @typedef {import('./types').SvxModule} SvxModule */

const metaModules = /** @type {Record<string, SvxModule>} */ (
	import.meta.glob('/src/lib/content/blog/*.svx', { eager: true })
);
const componentModules = /** @type {Record<string, () => Promise<SvxModule>>} */ (
	import.meta.glob('/src/lib/content/blog/*.svx')
);

/** @param {string} path */
function slugFromPath(path) {
	return (path.split('/').pop() ?? '').replace(/\.svx$/, '');
}

/** @returns {Array<{ slug: string } & Record<string, any>>} */
export function getAllPosts() {
	return Object.entries(metaModules)
		.filter(([, mod]) => isVisible(mod.metadata))
		.map(
			([path, mod]) =>
				/** @type {{ slug: string } & Record<string, any>} */ ({
					slug: slugFromPath(path),
					...mod.metadata
				})
		)
		.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

/** @returns {string[]} */
export function getPostSlugs() {
	return Object.entries(metaModules)
		.filter(([, mod]) => isVisible(mod.metadata))
		.map(([path]) => slugFromPath(path));
}

/** @param {string} slug */
export async function loadPost(slug) {
	const path = `/src/lib/content/blog/${slug}.svx`;
	const importModule = componentModules[path];
	if (!importModule) return null;

	const mod = await importModule();
	if (!isVisible(mod.metadata)) return null;

	return { slug, meta: mod.metadata, Content: mod.default };
}
