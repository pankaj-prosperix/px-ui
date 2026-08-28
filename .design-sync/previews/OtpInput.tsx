import { OtpInput } from "@px-ui/core";

// otpInputSlotVariants only defines "default" and "sm" — there is no "lg".
export const Sizes = () => (
  <div className="flex flex-col gap-4">
    {(["sm", "default"] as const).map((s) => (
      <div key={s} className="flex flex-col gap-1.5">
        <span className="text-ppx-neutral-11 text-xs">{s}</span>
        <OtpInput length={6} size={s} defaultValue="284915" />
      </div>
    ))}
  </div>
);

export const WithSeparator = () => (
  <OtpInput length={6} separatorAfter={[2]} defaultValue="284915" />
);

export const Invalid = () => <OtpInput length={6} invalid defaultValue="1234" />;
