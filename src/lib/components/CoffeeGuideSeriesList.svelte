<script>
	import DraftBadge from '$lib/components/DraftBadge.svelte';
	import { coffeeGuideHref } from '$lib/coffeeGuideHref.js';

	// One series' guides: the overview as a "Start here" card, then the numbered parts.
	// Used on the guides index (one per series) and on each series' own page.
	/** @type {{ overview: Record<string, any> | null, parts: Array<{ slug: string } & Record<string, any>>, headingLevel?: 'h2' | 'h3' }} */
	let { overview, parts, headingLevel = 'h3' } = $props();
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -- coffeeGuideHref() and coffeeGuideSeriesHref() call resolve() -->
{#if overview}
	<a
		href={coffeeGuideHref(/** @type {any} */ (overview))}
		class="block rounded-lg border-2 border-stone-300 bg-stone-50 p-5 hover:border-stone-500 dark:border-stone-700 dark:bg-stone-900 dark:hover:border-stone-500"
	>
		<p class="mb-1 text-xs font-semibold tracking-wide text-stone-500 uppercase">
			Start here · Overview
		</p>
		<svelte:element
			this={headingLevel}
			class="text-lg font-semibold text-stone-900 dark:text-stone-100"
		>
			{overview.title}<DraftBadge draft={overview.draft} />
		</svelte:element>
		<p class="mt-1 text-sm text-stone-600 dark:text-stone-400">
			{overview.description}
		</p>
	</a>
{/if}

{#if parts.length}
	<ol
		class="mt-3 space-y-3 {overview
			? 'ml-4 border-l-2 border-stone-200 pl-5 sm:ml-6 sm:pl-6 dark:border-stone-800'
			: ''}"
	>
		{#each parts as guide (guide.slug)}
			<li>
				<a
					href={coffeeGuideHref(guide)}
					class="flex gap-4 rounded-lg border border-stone-200 p-4 hover:border-stone-400 dark:border-stone-800 dark:hover:border-stone-600"
				>
					<span
						aria-hidden="true"
						class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-stone-100 text-sm font-semibold text-stone-600 dark:bg-stone-800 dark:text-stone-300"
						>{guide.part}</span
					>
					<span class="min-w-0">
						<span class="sr-only">Part {guide.part}: </span>
						<span class="block font-semibold text-stone-900 dark:text-stone-100">
							{guide.title}<DraftBadge draft={guide.draft} />
						</span>
						<span class="mt-1 block text-sm text-stone-600 dark:text-stone-400"
							>{guide.description}</span
						>
					</span>
				</a>
			</li>
		{/each}
	</ol>
{/if}
