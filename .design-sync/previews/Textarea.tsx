import { Textarea } from "@px-ui/core";

function TextareaBasicDemo() {
  return <Textarea placeholder="Enter your message" />;
}

function TextareaInvalidDemo() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Textarea placeholder="Valid textarea" />
        <span className="text-ppx-neutral-11 text-xs">Normal state</span>
      </div>
      <div className="flex flex-col gap-2">
        <Textarea invalid placeholder="Invalid textarea" />
        <span className="text-ppx-neutral-11 text-xs">
          Invalid state with error styling
        </span>
      </div>
      <div className="flex flex-col gap-2">
        <Textarea disabled placeholder="Disabled textarea" />
        <span className="text-ppx-neutral-11 text-xs">Disabled state</span>
      </div>
    </div>
  );
}

function TextareaSizesDemo() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Textarea size="sm" placeholder="Small textarea" />
        <span className="text-ppx-neutral-11 text-xs">
          Small (min-height: 3rem)
        </span>
      </div>
      <div className="flex flex-col gap-2">
        <Textarea size="default" placeholder="Default textarea" />
        <span className="text-ppx-neutral-11 text-xs">
          Default (min-height: 4rem)
        </span>
      </div>
    </div>
  );
}

export const Basic = TextareaBasicDemo;
export const Invalid = TextareaInvalidDemo;
export const Sizes = TextareaSizesDemo;
