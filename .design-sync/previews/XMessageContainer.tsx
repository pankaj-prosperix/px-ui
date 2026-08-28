import { XandiProvider, XMessageContainer } from "@px-ui/core";

// XMessageContainer renders whatever conversation is in XandiProvider context.
// Passing conversationId + a getConv handler seeds it with a real exchange so
// the card shows messages instead of an empty scroll area.
const conversation = {
  id: "c1",
  title: "Open jobs in Austin",
  createdAt: new Date("2026-08-20T14:30:00Z"),
  updatedAt: new Date("2026-08-20T14:32:00Z"),
  messages: [
    { id: "m1", role: "user" as const, content: "Show me all open jobs in Austin." },
    {
      id: "m2",
      role: "assistant" as const,
      content:
        "I found 12 open jobs in Austin, TX. The highest-paying is Senior Data Engineer at $92/hr, followed by Cloud Architect at $88/hr.",
    },
    { id: "m3", role: "user" as const, content: "Which ones are pending approval?" },
    {
      id: "m4",
      role: "assistant" as const,
      content: "3 of those 12 are pending approval: Senior Data Engineer, QA Analyst, and Warehouse Lead.",
    },
  ],
};

const handlers = {
  fetchResp: async () => ({ content: "Here are the 12 open jobs I found." }),
  getConv: async () => conversation,
  getConvHistory: async () => [],
};
const config = { assistantName: "Xandi" };

export const WithMessages = () => (
  <XandiProvider handlers={handlers} conversationId="c1" config={config}>
    <div className="w-full max-w-2xl border border-ppx-neutral-4 rounded-md">
      <XMessageContainer height={340} />
    </div>
  </XandiProvider>
);
