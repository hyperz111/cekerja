<script>
	import Head from "$components/Head.svelte";
</script>

<svelte:head>
	<Head title="Cekerja" description="Situs Web yang berisi daftar loker yang tersedia di Indonesia." />
</svelte:head>

<div class="flex flex-col items-center text-center *:my-2">
	<h1 class="text-5xl font-extrabold">Cekerja</h1>
	<p>Daftar loker yang tersedia di Indonesia.</p>
	<p class="max-w-xl bg-gray-100 text-gray-500 italic">
		Situs yang cocok untuk para pengangguran di Indonesia. Apalagi di saat ekonomi negara lagi berantakan. Gini amat jadi
		WNI.
		<br />
		<br />
		~ seorang anonim ~
	</p>
	<img class="shadow-xl shadow-gray-500" src="/homepage-sticker.jpg" alt="Stiker para pengangguran" />
	<a href="/loker" class="bg-gray-700 p-3 text-white hover:bg-gray-600">Lihat Daftar Loker</a>
</div>
