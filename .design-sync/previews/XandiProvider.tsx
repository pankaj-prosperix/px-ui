import { XandiProvider, XMainIntake } from "@px-ui/core";

// XandiProvider requires a handlers object. These previews supply a static
// stub: fetchResp resolves immediately so nothing is left in a loading state
// and the card renders a settled frame.
const handlers = {
  fetchResp: async () => ({ content: "Here are the 12 open jobs I found." }),
  getConvHistory: async () => [],
};
const config = { assistantName: "Xandi" };

export const WithIntake = () => (
  <XandiProvider handlers={handlers} config={config}>
    <div className="w-full max-w-2xl">
      <XMainIntake
        placeholder="Ask Xandi about jobs, suppliers, or timesheets…"
        suggestions={[
          { id: "1", label: "Open Jobs", prompt: "Show me all open jobs" },
          { id: "2", label: "Pending Approval", prompt: "Show me jobs pending for approval" },
        ]}
      />
    </div>
  </XandiProvider>
);
