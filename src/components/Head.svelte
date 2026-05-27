<script>
	import { page } from "$app/state";

	let { title, description, type = "website" } = $props();
	const ogUrl = `https://cekerja.netlify.app${page.url.pathname}`;
</script>

<svelte:head>
	<title>{title}{page.url.pathname !== "/" ? " | Cekerja" : ""}</title>
	<meta name="description" content={description} />

	<meta property="og:title" content={title} />
	<meta name="og:description" content={description} />
	<meta property="og:type" content={type} />
	{#if page.error !== null}
		<meta property="og:url" content={ogUrl} />
	{/if}
	<meta property="og:image" content="/icon.jpg" />
</svelte:head>
