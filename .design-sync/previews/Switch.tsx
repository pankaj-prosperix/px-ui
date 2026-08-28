import { Switch } from "@px-ui/core";

function SwitchBasicDemo() {
  return (
    <div className="flex items-center gap-2">
      <Switch id="notifications" />
      <label htmlFor="notifications" className="text-ppx-sm cursor-pointer">
        Enable notifications
      </label>
    </div>
  );
}

function SwitchDisabledDemo() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <Switch id="disabled-off" disabled />
        <label htmlFor="disabled-off" className="text-ppx-sm cursor-pointer">
          Disabled (off)
        </label>
      </div>
      <div className="flex items-center gap-2">
        <Switch id="disabled-on" disabled defaultChecked />
        <label htmlFor="disabled-on" className="text-ppx-sm cursor-pointer">
          Disabled (on)
        </label>
      </div>
    </div>
  );
}

function SwitchSizesDemo() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <div className="flex items-center gap-2">
        <Switch id="small" size="sm" defaultChecked />
        <label htmlFor="small" className="text-ppx-sm cursor-pointer">
          Small
        </label>
      </div>
      <div className="flex items-center gap-2">
        <Switch id="default" defaultChecked />
        <label htmlFor="default" className="text-ppx-sm cursor-pointer">
          Default
        </label>
      </div>
      <div className="flex items-center gap-2">
        <Switch id="large" size="lg" defaultChecked />
        <label htmlFor="large" className="text-ppx-sm cursor-pointer">
          Large
        </label>
      </div>
    </div>
  );
}

function SwitchWithLabelsDemo() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <Switch id="airplane" />
        <label htmlFor="airplane" className="text-ppx-sm cursor-pointer">
          Airplane mode
        </label>
      </div>
      <div className="flex items-center gap-2">
        <Switch id="wifi" defaultChecked />
        <label htmlFor="wifi" className="text-ppx-sm cursor-pointer">
          Wi-Fi
        </label>
      </div>
      <div className="flex items-center gap-2">
        <Switch id="bluetooth" defaultChecked />
        <label htmlFor="bluetooth" className="text-ppx-sm cursor-pointer">
          Bluetooth
        </label>
      </div>
      <div className="flex items-center gap-2">
        <Switch id="location" />
        <label htmlFor="location" className="text-ppx-sm cursor-pointer">
          Location services
        </label>
      </div>
    </div>
  );
}

export const Basic = SwitchBasicDemo;
export const Disabled = SwitchDisabledDemo;
export const Sizes = SwitchSizesDemo;
export const WithLabels = SwitchWithLabelsDemo;
