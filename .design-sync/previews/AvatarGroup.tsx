import { AvatarGroup } from "@px-ui/core";

function AvatarGroupBasicDemo() {
  const avatars = [
    { name: "Alice Johnson", imgSrc: "https://github.com/shadcn.png", size: "40px" },
    { name: "Bob Smith", imgSrc: null, size: "40px" },
    { name: "Carol Williams", imgSrc: null, size: "40px" },
    { name: "David Brown", imgSrc: null, size: "40px" },
  ];

  return <AvatarGroup avatars={avatars} />;
}

function AvatarGroupOverflowDemo() {
  const avatars = [
    { name: "Alice Johnson", imgSrc: null, size: "40px", variant: "rounded" as const },
    { name: "Bob Smith", imgSrc: null, size: "40px", variant: "rounded" as const },
    { name: "Carol Williams", imgSrc: null, size: "40px", variant: "rounded" as const },
    { name: "David Brown", imgSrc: null, size: "40px", variant: "rounded" as const },
    { name: "Eve Martinez", imgSrc: null, size: "40px", variant: "rounded" as const },
    { name: "Frank Davis", imgSrc: null, size: "40px", variant: "rounded" as const },
    { name: "Grace Wilson", imgSrc: null, size: "40px", variant: "rounded" as const },
    { name: "Henry Taylor", imgSrc: null, size: "40px", variant: "rounded" as const },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <AvatarGroup avatars={avatars} max={4} />
        <span className="text-ppx-neutral-11 text-xs">
          Max 4 avatars (hover +N to see all)
        </span>
      </div>
      <div className="flex flex-col gap-2">
        <AvatarGroup avatars={avatars} max={6} />
        <span className="text-ppx-neutral-11 text-xs">Max 6 avatars</span>
      </div>
    </div>
  );
}

function AvatarGroupSizesDemo() {
  const createAvatars = (size: string) => [
    { name: "Alice Johnson", imgSrc: null, size, variant: "rounded" as const },
    { name: "Bob Smith", imgSrc: null, size, variant: "rounded" as const },
    { name: "Carol Williams", imgSrc: null, size, variant: "rounded" as const },
    { name: "David Brown", imgSrc: null, size, variant: "rounded" as const },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <AvatarGroup avatars={createAvatars("32px")} />
        <span className="text-ppx-neutral-11 text-xs">Small (32px)</span>
      </div>
      <div className="flex flex-col gap-2">
        <AvatarGroup avatars={createAvatars("40px")} />
        <span className="text-ppx-neutral-11 text-xs">Default (40px)</span>
      </div>
      <div className="flex flex-col gap-2">
        <AvatarGroup avatars={createAvatars("48px")} />
        <span className="text-ppx-neutral-11 text-xs">Large (48px)</span>
      </div>
    </div>
  );
}

export const Basic = AvatarGroupBasicDemo;
export const Overflow = AvatarGroupOverflowDemo;
export const Sizes = AvatarGroupSizesDemo;
