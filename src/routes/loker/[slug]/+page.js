import data from "$lib/data.json";
import { error } from "@sveltejs/kit";

export const load = async ({ params }) => {
	const job = data.find((item) => String(item.id) === params.slug);

	if (!job) {
		throw error(404);
	}

	return { job };
};
