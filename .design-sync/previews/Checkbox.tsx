import { Checkbox, Label } from "@px-ui/core";

function CheckboxBasicDemo() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id="terms" />
      <Label htmlFor="terms">Accept terms and conditions</Label>
    </div>
  );
}

function CheckboxDisabledDemo() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <Checkbox id="disabled-unchecked" disabled />
        <Label htmlFor="disabled-unchecked">Disabled unchecked</Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="disabled-checked" disabled defaultChecked />
        <Label htmlFor="disabled-checked">Disabled checked</Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox
          id="disabled-indeterminate"
          disabled
          indeterminate
          defaultChecked
        />
        <Label htmlFor="disabled-indeterminate">Disabled indeterminate</Label>
      </div>
    </div>
  );
}

function CheckboxIndeterminateDemo() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <Checkbox id="unchecked" />
        <label htmlFor="unchecked" className="text-ppx-sm cursor-pointer">
          Unchecked state
        </label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="indeterminate" indeterminate defaultChecked />
        <label
          htmlFor="indeterminate"
          className="text-ppx-sm cursor-pointer"
        >
          Indeterminate state (mixed selection)
        </label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="checked" defaultChecked />
        <label htmlFor="checked" className="text-ppx-sm cursor-pointer">
          Checked state
        </label>
      </div>
    </div>
  );
}

function CheckboxSizesDemo() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <div className="flex items-center gap-2">
        <Checkbox id="small" size="sm" defaultChecked />
        <label htmlFor="small" className="text-ppx-sm cursor-pointer">
          Small
        </label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="default" size="default" defaultChecked />
        <label htmlFor="default" className="text-ppx-sm cursor-pointer">
          Default
        </label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="large" size="lg" defaultChecked />
        <label htmlFor="large" className="text-ppx-sm cursor-pointer">
          Large
        </label>
      </div>
    </div>
  );
}

export const Basic = CheckboxBasicDemo;
export const Disabled = CheckboxDisabledDemo;
export const Indeterminate = CheckboxIndeterminateDemo;
export const Sizes = CheckboxSizesDemo;
