import { XandiProvider, XHeader } from "@px-ui/core";

// XandiProvider requires a handlers object. These previews supply a static
// stub: fetchResp resolves immediately so nothing is left in a loading state
// and the card renders a settled frame.
const handlers = {
  fetchResp: async () => ({ content: "Here are the 12 open jobs I found." }),
  getConvHistory: async () => [],
};
const config = { assistantName: "Xandi" };

export const Default = () => (
  <XandiProvider handlers={handlers} config={config}>
    <div className="w-full max-w-2xl border border-ppx-neutral-4 rounded-md overflow-hidden">
      <XHeader onClose={() => {}} onToggleHistory={() => {}} />
    </div>
  </XandiProvider>
);
