import { Button, Spinner } from "@px-ui/core";

function SpinnerLoadingDemo() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-center rounded-lg border border-ppx-neutral-5 bg-ppx-neutral-1 p-8">
        <div className="flex flex-col items-center gap-3">
          <Spinner size="medium" />
          <span className="text-ppx-sm text-ppx-neutral-11">
            Loading content...
          </span>
        </div>
      </div>

      <Button disabled>
        <Spinner size="small" />
        Loading...
      </Button>
    </div>
  );
}

function SpinnerSizesDemo() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <div className="flex flex-col items-center gap-2">
        <Spinner size="small" />
        <span className="text-ppx-neutral-11 text-xs">Small</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Spinner size="medium" />
        <span className="text-ppx-neutral-11 text-xs">Medium</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Spinner size="large" />
        <span className="text-ppx-neutral-11 text-xs">Large</span>
      </div>
    </div>
  );
}

function SpinnerWithTextDemo() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <Spinner size="small" />
        <span className="text-ppx-sm">Loading...</span>
      </div>
      <div className="flex items-center gap-2">
        <Spinner size="medium" />
        <span className="text-ppx-sm">Processing your request...</span>
      </div>
      <div className="flex items-center gap-3">
        <Spinner size="large" />
        <span className="text-ppx-base">Please wait</span>
      </div>
    </div>
  );
}

export const Loading = SpinnerLoadingDemo;
export const Sizes = SpinnerSizesDemo;
export const WithText = SpinnerWithTextDemo;
