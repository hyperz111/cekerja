<script>
	import data from "$lib/data.json";
</script>

<div class="grid gap-3">
	{#each data as item (item.id)}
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
