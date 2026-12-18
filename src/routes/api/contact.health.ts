import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/contact/health")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const { handleContactHealth } = await import("@/lib/contact.server");
        return handleContactHealth(request);
      },
      OPTIONS: async ({ request }) => {
        const { contactPreflight } = await import("@/lib/contact.server");
        return contactPreflight(request);
      },
    },
  },
});
