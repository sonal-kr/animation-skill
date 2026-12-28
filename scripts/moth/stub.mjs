// lets the sets be built in node, without a browser: only for timing and counting
const any = () => new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => 0 : any()), apply: () => any() });
globalThis.document = { createElement: () => ({ getContext: () => any(), style: {} }), createElementNS: () => ({ addEventListener() {}, removeEventListener() {} }) }; globalThis.self = globalThis; globalThis.fetch = async () => { throw new Error("no"); }; process.on("unhandledRejection", () => {});
const { pathToFileURL } = await import("url"), path = await import("path"); await import(pathToFileURL(path.resolve("out/mo/time.mjs"))); process.exit(0);
