import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The chatbot's embedding model runs in this route. Vercel only needs the Linux x64 runtime.
  outputFileTracingIncludes: {
    "/api/chat": ["./models/all-MiniLM-L6-v2/*", "./node_modules/onnxruntime-node/bin/napi-v6/linux/x64/*"],
  },
  outputFileTracingExcludes: {
    "/api/chat": [
      "./node_modules/onnxruntime-node/bin/napi-v6/{darwin,win32}/**/*",
      "./node_modules/onnxruntime-node/bin/napi-v6/linux/arm64/**/*",
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
