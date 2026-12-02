<script>
	import CoffeeGuideCard from '$lib/components/CoffeeGuideCard.svelte';
	import CoffeeGuideSeriesList from '$lib/components/CoffeeGuideSeriesList.svelte';
	import { coffeeGuideSeriesHref } from '$lib/coffeeGuideHref.js';

	let { data } = $props();
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -- coffeeGuideHref() and coffeeGuideSeriesHref() call resolve() -->
<svelte:head>
	<title>Coffee Guides | Mountain Kitchen</title>
	<meta
		name="description"
		content="Plain-language coffee guides: what the words on a bag mean, how beans become coffee, and how to brew better at home."
	/>
</svelte:head>

<h1 class="mb-3 text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-50">
	Coffee Guides
</h1>
<p class="mb-6 max-w-2xl text-stone-600 dark:text-stone-400">
	The background I wish I'd had when I started: what the words on a coffee bag actually mean, and
	how to use them to find coffee you'll like.
</p>

{#if data.series.length || data.standalone.length}
	{#if data.series.length > 1}
		<nav aria-label="Guide series" class="mb-10 flex flex-wrap gap-2">
			{#each data.series as s (s.name)}
				<a
					href="#{s.id}"
					class="rounded-full border border-stone-200 px-3 py-1 text-sm text-stone-700 hover:border-stone-400 hover:text-stone-900 dark:border-stone-800 dark:text-stone-300 dark:hover:border-stone-600 dark:hover:text-stone-100"
					>{s.name}</a
				>
			{/each}
		</nav>
	{/if}

	<div class="flex flex-col gap-14">
		{#each data.series as s (s.name)}
			<section id={s.id} class="scroll-mt-6">
				<div
					class="mb-4 flex items-baseline justify-between gap-4 border-b border-stone-200 pb-2 dark:border-stone-800"
				>
					<h2 class="text-xl font-semibold text-stone-900 dark:text-stone-50">
						<a href={coffeeGuideSeriesHref(s.id)} class="hover:underline">{s.name}</a>
					</h2>
					<p class="shrink-0 text-sm text-stone-500">
						{s.parts.length}
						{s.parts.length === 1 ? 'part' : 'parts'}{s.overview ? ' + overview' : ''}
					</p>
				</div>

				<CoffeeGuideSeriesList overview={s.overview} parts={s.parts} />
			</section>
		{/each}

		{#if data.standalone.length}
			<section>
				<h2
					class="mb-4 border-b border-stone-200 pb-2 text-xl font-semibold text-stone-900 dark:border-stone-800 dark:text-stone-50"
				>
					{data.series.length ? 'More guides' : 'Guides'}
				</h2>
				<div class="flex flex-col gap-6">
					{#each data.standalone as guide (guide.slug)}
						<CoffeeGuideCard {guide} />
					{/each}
				</div>
			</section>
		{/if}
	</div>
{:else}
	<p class="text-sm text-stone-500">The first guides are on the way.</p>
{/if}
