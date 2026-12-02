<script>
	import DraftBadge from '$lib/components/DraftBadge.svelte';
	import CoffeeGuideSeries from '$lib/components/CoffeeGuideSeries.svelte';

	// A single guide page, shared by standalone guides (/coffee/guides/<slug>/) and
	// guides in a series (/coffee/guides/<series>/<slug>/).
	/** @type {{ meta: Record<string, any>, Content: any, slug: string, series: { id: string, name: string, guides: Array<{ slug: string } & Record<string, any>> } | null }} */
	let { meta, Content, slug, series } = $props();

	/** @param {string} date */
	function formatDate(date) {
		return new Date(date).toLocaleDateString('en-US', {
			year: 'numeric',
			month: 'long',
			day: 'numeric',
			timeZone: 'UTC'
		});
	}
</script>

<svelte:head>
	<title>{meta.title} | Mountain Kitchen</title>
	<meta name="description" content={meta.description} />
</svelte:head>

<h1 class="text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-50">
	{meta.title}<DraftBadge draft={meta.draft} />
</h1>
<p class="mt-2 text-stone-600 dark:text-stone-400">{meta.description}</p>
{#if meta.date}
	<p class="mt-2 text-sm text-stone-500">Published {formatDate(meta.date)}</p>
{/if}

<article class="prose mt-8 max-w-3xl prose-stone dark:prose-invert">
	<Content />
</article>

{#if series && series.guides.length > 1}
	<CoffeeGuideSeries
		name={series.name}
		seriesId={series.id}
		guides={series.guides}
		current={slug}
	/>
{/if}
