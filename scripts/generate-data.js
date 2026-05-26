import fs from "node:fs/promises";
import path from "node:path";

fetch("https://api.theirstack.com/v1/jobs/search", {
	method: "POST",
	headers: {
		"Content-Type": "application/json",
		Authorization: `Bearer ${process.env.THEIRSTACK_API}`,
	},
	body: JSON.stringify({
		company_country_code_or: ["ID"],
		limit: 10,
		page: 0,
		posted_at_max_age_days: 30,
	}),
})
	.then((response) => response.json())
	.then((data) =>
		fs.writeFile(path.resolve(import.meta.dirname, "../src/lib/data.json"), JSON.stringify(data.data, null, 2)),
	);
