import { Button, Tooltip } from "@px-ui/core";

function TooltipBasicDemo() {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger>
        <Button variant="outline">Hover me</Button>
      </Tooltip.Trigger>
      <Tooltip.Content>
        <p>This is a helpful tooltip</p>
      </Tooltip.Content>
    </Tooltip.Root>
  );
}

function TooltipDelayDemo() {
  return (
    <div className="flex items-center gap-4">
      <Tooltip.Root delay={0}>
        <Tooltip.Trigger>
          <Button variant="outline">No delay</Button>
        </Tooltip.Trigger>
        <Tooltip.Content>
          <p>Appears immediately</p>
        </Tooltip.Content>
      </Tooltip.Root>

      <Tooltip.Root delay={500}>
        <Tooltip.Trigger>
          <Button variant="outline">500ms delay</Button>
        </Tooltip.Trigger>
        <Tooltip.Content>
          <p>Appears after 500ms</p>
        </Tooltip.Content>
      </Tooltip.Root>

      <Tooltip.Root delay={1000}>
        <Tooltip.Trigger>
          <Button variant="outline">1000ms delay</Button>
        </Tooltip.Trigger>
        <Tooltip.Content>
          <p>Appears after 1 second</p>
        </Tooltip.Content>
      </Tooltip.Root>
    </div>
  );
}

function TooltipPositionsDemo() {
  return (
    <div className="flex items-center justify-center gap-4">
      <Tooltip.Root>
        <Tooltip.Trigger>
          <Button variant="outline">Top</Button>
        </Tooltip.Trigger>
        <Tooltip.Content side="top">
          <p>Tooltip on top</p>
        </Tooltip.Content>
      </Tooltip.Root>

      <Tooltip.Root>
        <Tooltip.Trigger>
          <Button variant="outline">Bottom</Button>
        </Tooltip.Trigger>
        <Tooltip.Content side="bottom">
          <p>Tooltip on bottom</p>
        </Tooltip.Content>
      </Tooltip.Root>

      <Tooltip.Root>
        <Tooltip.Trigger>
          <Button variant="outline">Left</Button>
        </Tooltip.Trigger>
        <Tooltip.Content side="left">
          <p>Tooltip on left</p>
        </Tooltip.Content>
      </Tooltip.Root>

      <Tooltip.Root>
        <Tooltip.Trigger>
          <Button variant="outline">Right</Button>
        </Tooltip.Trigger>
        <Tooltip.Content side="right">
          <p>Tooltip on right</p>
        </Tooltip.Content>
      </Tooltip.Root>
    </div>
  );
}

function TooltipWithIconDemo() {
  return (
    <div className="flex items-center gap-2">
      <span className="text-ppx-sm">Payment method</span>
      <Tooltip.Root>
        <Tooltip.Trigger>
          <button className="inline-flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-ppx-muted-foreground"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 16v-4" />
              <path d="M12 8h.01" />
            </svg>
          </button>
        </Tooltip.Trigger>
        <Tooltip.Content>
          <p>We accept all major credit cards and PayPal</p>
        </Tooltip.Content>
      </Tooltip.Root>
    </div>
  );
}

export const Basic = TooltipBasicDemo;
export const Delay = TooltipDelayDemo;
export const Positions = TooltipPositionsDemo;
export const WithIcon = TooltipWithIconDemo;
