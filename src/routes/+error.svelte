<script>
	import { page } from "$app/state";
</script>

<svelte:head></svelte:head>

<section class="flex items-center justify-center">
	<div class="text-center">
		<h2 class="my-2 text-6xl font-extrabold">{page.status}</h2>
		<p class="text-sm text-gray-500">{page.error.message}</p>
	</div>
</section>
