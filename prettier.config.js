import config from "@hyperz111/prettier-config/svelte";
import * as tailwindcss from "prettier-plugin-tailwindcss";

export default {
	...config,
	plugins: [...config.plugins, tailwindcss],
	tailwindStylesheet: "./src/routes/layout.css",
};
