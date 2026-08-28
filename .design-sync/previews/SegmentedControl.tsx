import { SegmentedControl } from "@px-ui/core";

function SegmentedControlBasicDemo() {
  return (
    <SegmentedControl.Root defaultValue="week">
      <SegmentedControl.Item value="day">Day</SegmentedControl.Item>
      <SegmentedControl.Item value="week">Week</SegmentedControl.Item>
      <SegmentedControl.Item value="month">Month</SegmentedControl.Item>
      <SegmentedControl.Item value="year">Year</SegmentedControl.Item>
    </SegmentedControl.Root>
  );
}

function SegmentedControlSizesDemo() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <SegmentedControl.Root defaultValue="list">
          <SegmentedControl.Item value="list" size="sm">
            List
          </SegmentedControl.Item>
          <SegmentedControl.Item value="grid" size="sm">
            Grid
          </SegmentedControl.Item>
          <SegmentedControl.Item value="cards" size="sm">
            Cards
          </SegmentedControl.Item>
        </SegmentedControl.Root>
        <span className="text-ppx-neutral-11 text-xs">Small</span>
      </div>

      <div className="flex flex-col gap-2">
        <SegmentedControl.Root defaultValue="list">
          <SegmentedControl.Item value="list" size="default">
            List
          </SegmentedControl.Item>
          <SegmentedControl.Item value="grid" size="default">
            Grid
          </SegmentedControl.Item>
          <SegmentedControl.Item value="cards" size="default">
            Cards
          </SegmentedControl.Item>
        </SegmentedControl.Root>
        <span className="text-ppx-neutral-11 text-xs">Default</span>
      </div>

      <div className="flex flex-col gap-2">
        <SegmentedControl.Root defaultValue="list">
          <SegmentedControl.Item value="list" size="lg">
            List
          </SegmentedControl.Item>
          <SegmentedControl.Item value="grid" size="lg">
            Grid
          </SegmentedControl.Item>
          <SegmentedControl.Item value="cards" size="lg">
            Cards
          </SegmentedControl.Item>
        </SegmentedControl.Root>
        <span className="text-ppx-neutral-11 text-xs">Large</span>
      </div>
    </div>
  );
}

function SegmentedControlWithIconsDemo() {
  return (
    <SegmentedControl.Root defaultValue="list">
      <SegmentedControl.Item value="list" className="gap-2">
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
        >
          <line x1="8" x2="21" y1="6" y2="6" />
          <line x1="8" x2="21" y1="12" y2="12" />
          <line x1="8" x2="21" y1="18" y2="18" />
          <line x1="3" x2="3.01" y1="6" y2="6" />
          <line x1="3" x2="3.01" y1="12" y2="12" />
          <line x1="3" x2="3.01" y1="18" y2="18" />
        </svg>
        List
      </SegmentedControl.Item>
      <SegmentedControl.Item value="grid" className="gap-2">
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
        >
          <rect width="7" height="7" x="3" y="3" rx="1" />
          <rect width="7" height="7" x="14" y="3" rx="1" />
          <rect width="7" height="7" x="14" y="14" rx="1" />
          <rect width="7" height="7" x="3" y="14" rx="1" />
        </svg>
        Grid
      </SegmentedControl.Item>
      <SegmentedControl.Item value="cards" className="gap-2">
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
        >
          <rect width="20" height="14" x="2" y="5" rx="2" />
          <line x1="2" x2="22" y1="10" y2="10" />
        </svg>
        Cards
      </SegmentedControl.Item>
    </SegmentedControl.Root>
  );
}

export const Basic = SegmentedControlBasicDemo;
export const Sizes = SegmentedControlSizesDemo;
export const WithIcons = SegmentedControlWithIconsDemo;
