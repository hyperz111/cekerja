<script>
	import "./layout.css";
	import favicon from "$lib/assets/favicon.svg";

	let { children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<nav class="flex justify-between bg-gray-600 px-6 py-3 text-white">
	<a href="/" class="font-extrabold">Cekerja</a>
	<ul class="flex gap-2">
		<li><a href="/tentang" class="hover:text-gray-500">Tentang</a></li>
		<li><a href="/loker" class="hover:text-gray-500">Loker</a></li>
	</ul>
</nav>

<main class="mx-auto max-w-6xl p-6">
	{@render children()}
</main>
