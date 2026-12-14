
import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields } from "better-auth/client/plugins";

export const authClient = createAuthClient({
  // Uses the current frontend origin.
  // Next.js rewrites /api/auth requests to the backend.
  fetchOptions: {
    credentials: "include",
  },

  plugins: [
    inferAdditionalFields({
      user: {
        role: { type: "string" },
        plan: { type: "string", required: false },
        phone: { type: "string", required: false },
        bio: { type: "string", required: false },
      },
    }),
  ],
});
