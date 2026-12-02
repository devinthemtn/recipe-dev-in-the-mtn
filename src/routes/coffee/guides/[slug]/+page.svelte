<script>
	import CoffeeGuideArticle from '$lib/components/CoffeeGuideArticle.svelte';
	import CoffeeGuideSeriesPage from '$lib/components/CoffeeGuideSeriesPage.svelte';

	let { data } = $props();
</script>

{#if data.kind === 'series'}
	<CoffeeGuideSeriesPage series={data.series} />
{:else}
	<CoffeeGuideArticle meta={data.meta} Content={data.Content} slug={data.slug} series={null} />
{/if}
