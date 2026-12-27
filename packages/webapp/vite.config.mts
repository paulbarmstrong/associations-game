import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

export default defineConfig({
	plugins: [react()],
	build: {
		outDir: process.env.BUILD_PATH ?? "build",
		emptyOutDir: true,
		commonjsOptions: { include: [/node_modules/] }
	},
	optimizeDeps: {
		include: ["common"]
	}
})