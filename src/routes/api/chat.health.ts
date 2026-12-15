import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/chat/health")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const { handleHealthRequest } = await import("@/lib/hari-assistant.server");
        return handleHealthRequest(request);
      },
      OPTIONS: async ({ request }) => {
        const { preflight } = await import("@/lib/hari-assistant.server");
        return preflight(request);
      },
    },
  },
});
