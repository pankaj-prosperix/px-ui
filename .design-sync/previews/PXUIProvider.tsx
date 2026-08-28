import { PXUIProvider, Button, Input, Label } from "@px-ui/core";

// PXUIProvider is the root wrapper: it supplies the toast context that
// toast-driven components need. It renders no chrome of its own, so the card
// shows it wrapping a small composition.
export const WrappingAComposition = () => (
  <PXUIProvider>
    <div className="flex w-full max-w-sm flex-col gap-3">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="pxui-email">Work email</Label>
        <Input id="pxui-email" placeholder="you@company.com" />
      </div>
      <Button variant="primary">Send invite</Button>
    </div>
  </PXUIProvider>
);
