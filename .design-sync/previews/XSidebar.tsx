import { XandiProvider, XSidebar } from "@px-ui/core";

// XandiProvider requires a handlers object. These previews supply a static
// stub: fetchResp resolves immediately so nothing is left in a loading state
// and the card renders a settled frame.
const handlers = {
  fetchResp: async () => ({ content: "Here are the 12 open jobs I found." }),
  getConvHistory: async () => [],
};
const config = { assistantName: "Xandi" };

export const Open = () => (
  <XandiProvider handlers={handlers} config={config}>
    <div className="relative h-[420px] w-full max-w-md border border-ppx-neutral-4 rounded-md overflow-hidden">
      <XSidebar isOpen onClose={() => {}} />
    </div>
  </XandiProvider>
);
