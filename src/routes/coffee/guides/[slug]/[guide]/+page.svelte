<script>
	import CoffeeGuideArticle from '$lib/components/CoffeeGuideArticle.svelte';

	let { data } = $props();
</script>

<CoffeeGuideArticle meta={data.meta} Content={data.Content} slug={data.slug} series={data.series} />
