import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { handleChatRequest } = await import("@/lib/hari-assistant.server");
        return handleChatRequest(request);
      },
      OPTIONS: async ({ request }) => {
        const { preflight } = await import("@/lib/hari-assistant.server");
        return preflight(request);
      },
    },
  },
});
