import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    index: "src/index.ts",
    tailwind: "src/tailwind.ts",
    "theme/rainbowkit": "src/theme/rainbowkit.ts",
    "geometry/shell": "src/geometry/shell.ts",
  },
  format: ["esm"],
  dts: true,
  sourcemap: true,
  clean: true,
  treeshake: true,
  splitting: true,
  external: [
    "react",
    "react-dom",
    "react/jsx-runtime",
    "@rainbow-me/rainbowkit",
    "lucide-react",
    "framer-motion",
    "three",
    "@react-three/fiber",
    "@react-three/drei",
  ],
  esbuildOptions(options) {
    // Only React entry needs the client directive for RSC consumers.
    if (options.entryPoints && !JSON.stringify(options.entryPoints).includes("index")) {
      return;
    }
  },
  banner: {
    js: '"use client";',
  },
});
