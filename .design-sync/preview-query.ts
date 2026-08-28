// Bundled into window.PxUi via cfg.extraEntries so cfg.provider can mount a
// QueryClientProvider from the SAME react-query instance the DS components
// consume. Importing react-query in a preview file instead yields a second
// copy with its own context, and async components still throw
// "No QueryClient set".
import { QueryClient } from "@tanstack/react-query";

export { QueryClientProvider } from "@tanstack/react-query";

export const previewQueryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: false, refetchOnWindowFocus: false, staleTime: Infinity },
  },
});
