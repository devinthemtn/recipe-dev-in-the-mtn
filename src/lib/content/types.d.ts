import type { Component } from 'svelte';

/** A compiled mdsvex (.svx) file: its frontmatter and the rendered component. */
export interface SvxModule {
	metadata: Record<string, any>;
	default: Component;
}
