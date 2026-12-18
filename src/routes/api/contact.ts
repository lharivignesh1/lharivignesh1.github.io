import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { handleContactRequest } = await import("@/lib/contact.server");
        return handleContactRequest(request);
      },
      OPTIONS: async ({ request }) => {
        const { contactPreflight } = await import("@/lib/contact.server");
        return contactPreflight(request);
      },
    },
  },
});
