<script>
	import Head from "$components/Head.svelte";
	import data from "$lib/data.json";

	let results = $state(data);
	let searching = $state(false);
	let searchTimeout;

	const handleSearch = (event) => {
		if (!searching) {
			searching = true;
		}

		clearTimeout(searchTimeout);

		searchTimeout = setTimeout(() => {
			const value = event.target.value;

			if (value === "") {
				results = data;
			} else {
				results = data.filter(
					(item) =>
						item.job_title.includes(value) ||
						item.company_object.name.includes(value) ||
						item.keyword_slugs.some((keyword) => keyword.includes(value)),
				);
			}
		}, 300);
	};
</script>

<svelte:head>
	<Head title="Loker" description="Daftar loker di Indonesia" />
</svelte:head>

<div class="mb-5 flex flex-col gap-1">
	<input
		type="text"
		oninput={handleSearch}
		class="w-full rounded-2xl border-2 border-neutral-600 bg-gray-50 p-2"
		placeholder="Cari..." />

	{#if searching}
		<p>
			Ditemukan <b class="font-bold">{results.length}</b> loker dari <b class="font-bold">{data.length}</b> loker yang tersedia
		</p>
	{/if}
</div>

<div class="grid gap-3">
	{#each results as item (item.id)}
		<section class="flex flex-col gap-3 rounded-2xl border-2 border-black bg-neutral-100 p-5 md:flex-row">
			<img src={item.company_object.logo} alt="Logo Perusahaan" class="w-full max-w-xs border-4 border-neutral-500" />
			<div class="flex-1">
				<h3 class="text-gray-500">{item.company_object.name}</h3>
				<h2 class="text-2xl font-semibold">{item.job_title}</h2>
				<div class="my-2 flex flex-wrap gap-1">
					{#each item.keyword_slugs as keyword}
						<span class="border-2 border-black px-1">{keyword}</span>
					{/each}
				</div>
				<a href="/loker/{item.id}" class="link">Lihat detail</a>
			</div>
		</section>
	{/each}
</div>
