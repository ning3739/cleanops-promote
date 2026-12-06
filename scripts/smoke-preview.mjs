import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { preview } from "vite";

const server = await preview({
	preview: { host: "127.0.0.1", port: 0, strictPort: true },
});

try {
	const address = server.httpServer.address();
	assert.ok(address && typeof address !== "string", "The preview needs a TCP port.");
	const smoke = spawn(
		process.execPath,
		["scripts/smoke.mjs", `http://127.0.0.1:${address.port}`],
		{ stdio: "inherit" },
	);
	const [code] = await once(smoke, "exit");
	process.exitCode = code ?? 1;
} finally {
	await server.close();
}
