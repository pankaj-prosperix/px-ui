import { Progress } from "@px-ui/core";

function ProgressBasicDemo() {
  return (
    <Progress.Root value={65} className="w-full max-w-md">
      <Progress.Track>
        <Progress.Indicator />
      </Progress.Track>
    </Progress.Root>
  );
}

function ProgressSizesDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Progress.Root value={40}>
          <Progress.Track size="sm">
            <Progress.Indicator />
          </Progress.Track>
        </Progress.Root>
        <span className="text-ppx-neutral-11 text-xs">Small</span>
      </div>

      <div className="flex flex-col gap-2">
        <Progress.Root value={60}>
          <Progress.Track size="default">
            <Progress.Indicator />
          </Progress.Track>
        </Progress.Root>
        <span className="text-ppx-neutral-11 text-xs">Default</span>
      </div>

      <div className="flex flex-col gap-2">
        <Progress.Root value={80}>
          <Progress.Track size="lg">
            <Progress.Indicator />
          </Progress.Track>
        </Progress.Root>
        <span className="text-ppx-neutral-11 text-xs">Large</span>
      </div>
    </div>
  );
}

function ProgressStatesDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <Progress.Root value={0}>
        <div className="mb-2 flex items-center justify-between">
          <Progress.Label>Starting...</Progress.Label>
          <Progress.Value />
        </div>
        <Progress.Track>
          <Progress.Indicator />
        </Progress.Track>
      </Progress.Root>

      <Progress.Root value={50}>
        <div className="mb-2 flex items-center justify-between">
          <Progress.Label>In progress</Progress.Label>
          <Progress.Value />
        </div>
        <Progress.Track>
          <Progress.Indicator />
        </Progress.Track>
      </Progress.Root>

      <Progress.Root value={100}>
        <div className="mb-2 flex items-center justify-between">
          <Progress.Label>Complete!</Progress.Label>
          <Progress.Value />
        </div>
        <Progress.Track>
          <Progress.Indicator />
        </Progress.Track>
      </Progress.Root>
    </div>
  );
}

function ProgressWithLabelDemo() {
  return (
    <Progress.Root value={45} className="w-full max-w-md">
      <div className="mb-2 flex items-center justify-between">
        <Progress.Label>Uploading files...</Progress.Label>
        <Progress.Value />
      </div>
      <Progress.Track>
        <Progress.Indicator />
      </Progress.Track>
    </Progress.Root>
  );
}

export const Basic = ProgressBasicDemo;
export const Sizes = ProgressSizesDemo;
export const States = ProgressStatesDemo;
export const WithLabel = ProgressWithLabelDemo;
