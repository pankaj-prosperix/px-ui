import { Avatar } from "@px-ui/core";

function AvatarBasicDemo() {
  return (
    <Avatar
      imgSrc="https://github.com/shadcn.png"
      name="John Doe"
      size="40px"
      variant="rounded"
    />
  );
}

function AvatarInitialsDemo() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Avatar name="John Doe" size="48px" variant="rounded" />
      <Avatar name="Jane Smith" size="48px" variant="rounded" />
      <Avatar name="Robert Johnson" size="48px" variant="rounded" />
      <Avatar name="Emily Davis" size="48px" variant="rounded" />
      <Avatar name="Michael Wilson" size="48px" variant="rounded" />
    </div>
  );
}

function AvatarSizesDemo() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <div className="flex flex-col items-center gap-2">
        <Avatar
          imgSrc="https://github.com/shadcn.png"
          name="John Doe"
          size="32px"
          variant="rounded"
        />
        <span className="text-ppx-neutral-11 text-xs">32px</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Avatar
          imgSrc="https://github.com/shadcn.png"
          name="John Doe"
          size="40px"
          variant="rounded"
        />
        <span className="text-ppx-neutral-11 text-xs">40px</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Avatar
          imgSrc="https://github.com/shadcn.png"
          name="John Doe"
          size="48px"
          variant="rounded"
        />
        <span className="text-ppx-neutral-11 text-xs">48px</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Avatar
          imgSrc="https://github.com/shadcn.png"
          name="John Doe"
          size="64px"
          variant="rounded"
        />
        <span className="text-ppx-neutral-11 text-xs">64px</span>
      </div>
    </div>
  );
}

function AvatarVariantsDemo() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <div className="flex flex-col items-center gap-2">
        <Avatar
          imgSrc="https://github.com/shadcn.png"
          name="Acme Inc"
          size="48px"
          variant="squared"
        />
        <span className="text-ppx-neutral-11 text-xs">Squared</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Avatar
          imgSrc="https://github.com/shadcn.png"
          name="John Doe"
          size="48px"
          variant="rounded"
        />
        <span className="text-ppx-neutral-11 text-xs">Rounded</span>
      </div>
    </div>
  );
}

function AvatarWithBadgeDemo() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <div className="relative">
        <Avatar
          imgSrc="https://github.com/shadcn.png"
          name="John Doe"
          size="48px"
          variant="rounded"
        />
        <div className="bg-ppx-green-5 border-ppx-neutral-1 absolute bottom-0 right-0 size-3 rounded-full border-2" />
      </div>

      <div className="relative">
        <Avatar
          imgSrc="https://github.com/shadcn.png"
          name="Jane Smith"
          size="48px"
          variant="rounded"
        />
        <div className="bg-ppx-yellow-5 border-ppx-neutral-1 absolute bottom-0 right-0 size-3 rounded-full border-2" />
      </div>

      <div className="relative">
        <Avatar
          imgSrc="https://github.com/shadcn.png"
          name="Bob Wilson"
          size="48px"
          variant="rounded"
        />
        <div className="bg-ppx-neutral-8 border-ppx-neutral-1 absolute bottom-0 right-0 size-3 rounded-full border-2" />
      </div>
    </div>
  );
}

export const Basic = AvatarBasicDemo;
export const Initials = AvatarInitialsDemo;
export const Sizes = AvatarSizesDemo;
export const Variants = AvatarVariantsDemo;
export const WithBadge = AvatarWithBadgeDemo;
