import { XandiProvider, XMessageActions } from "@px-ui/core";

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
    <XMessageActions.Root>
      <XMessageActions.Copy content="Here are the 12 open jobs I found." />
      <XMessageActions.Feedback messageId="msg-1" />
    </XMessageActions.Root>
  </XandiProvider>
);
