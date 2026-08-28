import { XChatHistory } from "@px-ui/core";

// Fixed timestamps — a relative-time render must not change between captures.
const items = [
  { id: "c1", title: "Open jobs in Austin", timestamp: new Date("2026-08-20T14:30:00Z") },
  { id: "c2", title: "Timesheets pending approval", timestamp: new Date("2026-08-19T09:15:00Z") },
  { id: "c3", title: "Supplier spend last quarter", timestamp: new Date("2026-08-14T16:45:00Z") },
];

export const WithItems = () => (
  <div className="w-full max-w-sm">
    <XChatHistory items={items} activeChatId="c1" onSelectChat={() => {}} />
  </div>
);

export const Loading = () => (
  <div className="w-full max-w-sm">
    <XChatHistory items={[]} isLoading />
  </div>
);
