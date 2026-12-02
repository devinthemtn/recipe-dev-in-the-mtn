<script>
	import CoffeeGuideSeriesList from '$lib/components/CoffeeGuideSeriesList.svelte';

	// A guide series' own page, at /coffee/guides/<series>/.
	/** @type {{ series: { name: string, overview: Record<string, any> | null, parts: Array<{ slug: string } & Record<string, any>> } }} */
	let { series } = $props();
</script>

<svelte:head>
	<title>{series.name} | Coffee Guides | Mountain Kitchen</title>
	{#if series.overview?.description}
		<meta name="description" content={series.overview.description} />
	{/if}
</svelte:head>

<p class="mb-1 text-xs font-semibold tracking-wide text-stone-500 uppercase">Guide series</p>
<h1 class="mb-3 text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-50">
	{series.name}
</h1>
<p class="mb-8 text-sm text-stone-500">
	{series.parts.length}
	{series.parts.length === 1 ? 'part' : 'parts'}{series.overview ? ' + overview' : ''}
</p>

<CoffeeGuideSeriesList overview={series.overview} parts={series.parts} headingLevel="h2" />
