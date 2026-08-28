import { Button } from "@px-ui/core";

const ArrowRight = ({ size = 16 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

export const Variants = () => (
  <div className="flex flex-wrap items-center gap-4">
    {(["default", "primary", "destructive", "outline", "primary-outline", "ghost", "link"] as const).map((v) => (
      <div key={v} className="flex flex-col items-center gap-2">
        <Button variant={v}>{v.replace(/(^|-)([a-z])/g, (_, d, c) => (d ? " " : "") + c.toUpperCase())}</Button>
        <span className="text-ppx-neutral-11 text-xs">{v}</span>
      </div>
    ))}
  </div>
);

export const Sizes = () => (
  <div className="flex flex-wrap items-center gap-4">
    <div className="flex flex-col items-center gap-2">
      <Button size="sm">Small</Button>
      <span className="text-ppx-neutral-11 text-xs">sm</span>
    </div>
    <div className="flex flex-col items-center gap-2">
      <Button size="default">Default</Button>
      <span className="text-ppx-neutral-11 text-xs">default</span>
    </div>
    <div className="flex flex-col items-center gap-2">
      <Button size="lg">Large</Button>
      <span className="text-ppx-neutral-11 text-xs">lg</span>
    </div>
    <div className="flex flex-col items-center gap-2">
      <Button size="icon-sm"><ArrowRight size={16} /></Button>
      <span className="text-ppx-neutral-11 text-xs">icon-sm</span>
    </div>
    <div className="flex flex-col items-center gap-2">
      <Button size="icon"><ArrowRight size={20} /></Button>
      <span className="text-ppx-neutral-11 text-xs">icon</span>
    </div>
  </div>
);

export const WithIcons = () => (
  <div className="flex flex-wrap items-center gap-4">
    <Button variant="primary">Continue <ArrowRight /></Button>
    <Button variant="outline"><ArrowRight /> Back to list</Button>
  </div>
);

export const Disabled = () => (
  <div className="flex flex-wrap items-center gap-4">
    <Button disabled>Default</Button>
    <Button variant="primary" disabled>Primary</Button>
    <Button variant="destructive" disabled>Destructive</Button>
    <Button variant="outline" disabled>Outline</Button>
    <Button variant="ghost" disabled>Ghost</Button>
  </div>
);
