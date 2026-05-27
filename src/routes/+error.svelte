<script>
	import Head from "$components/Head.svelte";
	import { page } from "$app/state";
</script>

<svelte:head>
	<Head title="{page.status} {page.error.message}" description="Maaf, telah terjadi kesalahan" />
</svelte:head>

<section class="flex items-center justify-center">
	<div class="text-center">
		<h2 class="my-2 text-6xl font-extrabold">{page.status}</h2>
		<p class="text-sm text-gray-500">{page.error.message}</p>
	</div>
</section>
