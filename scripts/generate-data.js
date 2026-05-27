import fs from "node:fs/promises";
import path from "node:path";

const DESTINATION = path.resolve(import.meta.dirname, "../src/lib/data.json");

fetch("https://api.theirstack.com/v1/jobs/search", {
	method: "POST",
	headers: {
		"Content-Type": "application/json",
		Authorization: `Bearer ${process.env.THEIRSTACK_API}`,
	},
	body: JSON.stringify({
		company_country_code_or: ["ID"],
		limit: 15,
		page: 0,
		posted_at_max_age_days: 30,
	}),
})
	.then((response) => response.json())
	.then(async ({ data }) => {
		try {
			const content = await fs.readFile(DESTINATION);
			const old = JSON.parse(content);
			const all = [...data, ...old].filter(
				(item, index, array) => array.findIndex((member) => member.id === item.id) === index,
			);
			return all.slice(-50);
		} catch (_error) {
			return data;
		}
	})
	.then((data) => fs.writeFile(DESTINATION, JSON.stringify(data)))
	.catch((error) => console.error(error));
