import * as React from "react";
import { Button, Collapsible } from "@px-ui/core";

function CollapsibleBasicDemo() {
  return (
    <Collapsible.Root className="w-md mx-auto">
      <Collapsible.Trigger className="text-ppx-sm">
        <Collapsible.ToggleIcon />
        <span>Show more details</span>
      </Collapsible.Trigger>
      <Collapsible.Panel>
        <div className="text-ppx-sm mt-2">
          <p>
            This is the collapsible content that can be expanded or collapsed.
            Click the trigger above to toggle visibility.
          </p>
        </div>
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}

function CollapsibleControlledDemo() {
  const [open, setOpen] = React.useState(false);

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <div className="flex items-center gap-2">
        <Button size="sm" variant="outline" onClick={() => setOpen(!open)}>
          {open ? "Collapse" : "Expand"}
        </Button>
        <span className="text-ppx-sm text-gray-500">
          Panel is {open ? "open" : "closed"}
        </span>
      </div>
      <Collapsible.Root open={open} onOpenChange={setOpen}>
        <Collapsible.Trigger className="text-ppx-sm">
          <Collapsible.ToggleIcon />
          <span>Click here or use button above</span>
        </Collapsible.Trigger>
        <Collapsible.Panel>
          <div className="mt-2 text-ppx-sm text-gray-600">
            <p>
              This collapsible is controlled externally. You can toggle it using
              the button above or by clicking the trigger.
            </p>
          </div>
        </Collapsible.Panel>
      </Collapsible.Root>
    </div>
  );
}

function CollapsibleNestedDemo() {
  return (
    <div className="w-full max-w-md">
      <Collapsible.Root defaultOpen>
        <Collapsible.Trigger className="group flex items-center gap-2 text-ppx-sm font-medium text-gray-900 hover:text-gray-700">
          <Collapsible.ToggleIcon />
          <span>Documentation</span>
        </Collapsible.Trigger>
        <Collapsible.Panel>
          <div className="ml-5 mt-2 flex flex-col gap-2">
            <Collapsible.Root>
              <Collapsible.Trigger className="group flex items-center gap-2 text-ppx-sm font-medium text-gray-700 hover:text-gray-900">
                <Collapsible.ToggleIcon />
                <span>Getting Started</span>
              </Collapsible.Trigger>
              <Collapsible.Panel>
                <div className="ml-5 mt-1 flex flex-col gap-1 text-ppx-sm text-gray-600">
                  <p>Introduction</p>
                  <p>Installation</p>
                  <p>Quick Start</p>
                </div>
              </Collapsible.Panel>
            </Collapsible.Root>
            <Collapsible.Root>
              <Collapsible.Trigger className="group flex items-center gap-2 text-ppx-sm font-medium text-gray-700 hover:text-gray-900">
                <Collapsible.ToggleIcon />
                <span>Components</span>
              </Collapsible.Trigger>
              <Collapsible.Panel>
                <div className="ml-5 mt-1 flex flex-col gap-1 text-ppx-sm text-gray-600">
                  <p>Button</p>
                  <p>Input</p>
                  <p>Dialog</p>
                </div>
              </Collapsible.Panel>
            </Collapsible.Root>
          </div>
        </Collapsible.Panel>
      </Collapsible.Root>
    </div>
  );
}

function CollapsibleWithIconDemo() {
  return (
    <div className="w-full max-w-md">
      <Collapsible.Root className="rounded-ppx-s border p-3">
        <Collapsible.Trigger className="text-ppx-sm justify-between">
          <span>Advanced Settings</span>
          <Collapsible.ToggleIcon />
        </Collapsible.Trigger>
        <Collapsible.Panel>
          <div className="pt-3">
            <div className="text-ppx-sm flex flex-col gap-3 text-gray-600">
              <div className="flex justify-between">
                <span>Enable notifications</span>
                <span className="text-gray-900">On</span>
              </div>
              <div className="flex justify-between">
                <span>Auto-save drafts</span>
                <span className="text-gray-900">Every 5 minutes</span>
              </div>
              <div className="flex justify-between">
                <span>Theme preference</span>
                <span className="text-gray-900">System</span>
              </div>
            </div>
          </div>
        </Collapsible.Panel>
      </Collapsible.Root>
    </div>
  );
}

export const Basic = CollapsibleBasicDemo;
export const Controlled = CollapsibleControlledDemo;
export const Nested = CollapsibleNestedDemo;
export const WithIcon = CollapsibleWithIconDemo;
