<script>
	import Head from "$components/Head.svelte";

	let { data } = $props();

	const employmentStatusesMappings = {
		full_time: "Penuh waktu",
		part_time: "Paruh waktu",
		contract: "Kontrak",
		internship: "Magang",
		temporary: "Sementara",
	};
</script>

<svelte:head>
	<Head
		title="{data.job.job_title} oleh {data.job.company_object.name}"
		description="Loker {data.job.job_title} dari {data.job.company_object.name}"
		type="article" />
</svelte:head>

<article class="flex flex-col gap-3 border-2 border-black p-5 md:flex-row">
	<aside class="flex w-full max-w-xs flex-col gap-3">
		<img src={data.job.company_object.logo} alt="Logo Perusahaan" class="w-full border-4 border-neutral-500" />
		<h2 class="text-2xl font-extrabold">{data.job.job_title}</h2>

		<div>
			<h3 class="text-xl font-semibold">Perusahaan</h3>
			<p class="text-gray-600">{data.job.company_object.name}</p>
		</div>

		<div>
			<h3 class="text-xl font-semibold">Lokasi</h3>
			<p class="text-gray-600">{data.job.location}</p>
		</div>

		<div>
			<h3 class="text-xl font-semibold">Tanggal Posting</h3>
			<p class="text-gray-600">
				{new Date(data.job.date_posted).toLocaleDateString("id-ID", {
					weekday: "long",
					year: "numeric",
					month: "long",
					day: "numeric",
				})}
			</p>
		</div>

		<div>
			<h3 class="text-xl font-semibold">Tautan</h3>
			<a href={data.job.url} class="link break-words">{new URL(data.job.url).hostname}</a>
		</div>

		<div>
			<h3 class="text-xl font-semibold">Status Pekerjaan</h3>
			<div class="my-2 flex flex-wrap gap-1">
				{#each data.job.employment_statuses as status}
					<span class="border-2 border-black px-1">{employmentStatusesMappings[status] || status}</span>
				{/each}
			</div>
		</div>

		<div>
			<h3 class="text-xl font-semibold">Kata Kunci</h3>
			<div class="my-2 flex flex-wrap gap-1">
				{#each data.job.keyword_slugs as keyword}
					<span class="border-2 border-black px-1">{keyword}</span>
				{/each}
			</div>
		</div>
	</aside>

	<section class="flex-1">
		<h3 class="text-xl font-semibold">Deskripsi</h3>
		<pre class="rounded-xl bg-gray-100 p-3 whitespace-pre-line">{data.job.description}</pre>
	</section>
</article>
