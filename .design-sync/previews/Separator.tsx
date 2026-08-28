import { Separator } from "@px-ui/core";

function SeparatorDecorativeDemo() {
  return (
    <div className="w-full max-w-md space-y-6">
      <div>
        <p className="text-ppx-sm mb-2">Semantic separator (default)</p>
        <div className="space-y-1">
          <p className="text-ppx-xs text-ppx-neutral-11">Section A</p>
        </div>
        <Separator orientation="horizontal" className="my-4" />
        <div className="space-y-1">
          <p className="text-ppx-xs text-ppx-neutral-11">Section B</p>
        </div>
      </div>

      <div>
        <p className="text-ppx-sm mb-2">Decorative separator</p>
        <div className="space-y-1">
          <p className="text-ppx-xs text-ppx-neutral-11">Purely visual</p>
        </div>
        <Separator
          orientation="horizontal"
          decorative
          className="my-4"
        />
        <div className="space-y-1">
          <p className="text-ppx-xs text-ppx-neutral-11">
            Not announced by screen readers
          </p>
        </div>
      </div>
    </div>
  );
}

function SeparatorHorizontalDemo() {
  return (
    <div className="w-full max-w-md">
      <div className="space-y-1">
        <h4 className="text-ppx-sm font-medium">Profile Settings</h4>
        <p className="text-ppx-neutral-11 text-ppx-xs">
          Manage your account preferences
        </p>
      </div>
      <Separator orientation="horizontal" className="my-4" />
      <div className="flex h-5 items-center space-x-4 text-ppx-sm">
        <div>Account</div>
        <Separator orientation="vertical" />
        <div>Privacy</div>
        <Separator orientation="vertical" />
        <div>Security</div>
      </div>
    </div>
  );
}

function SeparatorVerticalDemo() {
  return (
    <div className="flex h-20 items-center space-x-4">
      <div className="text-ppx-sm">Profile</div>
      <Separator orientation="vertical" />
      <div className="text-ppx-sm">Settings</div>
      <Separator orientation="vertical" />
      <div className="text-ppx-sm">Help</div>
      <Separator orientation="vertical" />
      <div className="text-ppx-sm">Logout</div>
    </div>
  );
}

export const Decorative = SeparatorDecorativeDemo;
export const Horizontal = SeparatorHorizontalDemo;
export const Vertical = SeparatorVerticalDemo;
