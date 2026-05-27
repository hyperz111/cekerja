<script>
	import Head from "$components/Head.svelte";
</script>

<svelte:head>
	<Head title="Tentang" description="Tentang Situs Web Cekerja" />
</svelte:head>

<h1 class="mb-4 text-5xl font-extrabold">Tentang</h1>
<p>
	<b class="font-bold">Cekerja</b> adalah situs web untuk menampilkan beberapa daftar loker yang tersedia di Indonesia. Situs web
	ini bertujuan untuk memberikan kesempatan kepada para pengangguran di Indonesia supaya mendapatkan pekerjaan yang diinginkan.
</p>
<p>
	<b class="font-bold">Cekerja</b> menggunakan data dari
	<a href="https://theirstack.com/en/docs/api-reference/jobs/search_jobs_v1" class="link">API TheirStack</a> yang menyediakan data-data
	loker yang tersedia. Data-data tersebut akan kami coba perbarui secara berkala.
</p>
<p>
	<b class="font-bold">Cekerja</b> menggunakan <a href="https://netlify.com" class="link">Netlify</a> sebagai sarana
	<i class="italic">hosting</i>
	kami. Kemudian kami menggunakan <a href="https://svelte.dev/docs/kit/introduction" class="link">SvelteKit</a> sebagai
	<i class="italic">tech stack</i> kami.
</p>
<p>
	Untuk logo situs web, kami ambil dari <a href="https://pin.it/3Gzs1fH2t" class="link">sini</a>.
</p>

<style lang="postcss">
	@reference "tailwindcss";

	p {
		@apply my-2;
	}
</style>
