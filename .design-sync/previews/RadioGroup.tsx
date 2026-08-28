import { RadioGroup } from "@px-ui/core";

function RadioGroupBasicDemo() {
  return (
    <RadioGroup.Group defaultValue="comfortable">
      <div className="flex items-center gap-2">
        <RadioGroup.Item value="default" id="default" />
        <label htmlFor="default" className="text-ppx-sm cursor-pointer">
          Default
        </label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroup.Item value="comfortable" id="comfortable" />
        <label htmlFor="comfortable" className="text-ppx-sm cursor-pointer">
          Comfortable
        </label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroup.Item value="compact" id="compact" />
        <label htmlFor="compact" className="text-ppx-sm cursor-pointer">
          Compact
        </label>
      </div>
    </RadioGroup.Group>
  );
}

function RadioGroupHorizontalDemo() {
  return (
    <RadioGroup.Group defaultValue="email" className="flex-row flex-wrap">
      <div className="flex items-center gap-2">
        <RadioGroup.Item value="email" id="contact-email" />
        <label htmlFor="contact-email" className="text-ppx-sm cursor-pointer">
          Email
        </label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroup.Item value="phone" id="contact-phone" />
        <label htmlFor="contact-phone" className="text-ppx-sm cursor-pointer">
          Phone
        </label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroup.Item value="sms" id="contact-sms" />
        <label htmlFor="contact-sms" className="text-ppx-sm cursor-pointer">
          SMS
        </label>
      </div>
    </RadioGroup.Group>
  );
}

function RadioGroupSizesDemo() {
  return (
    <div className="flex flex-col gap-6">
      <RadioGroup.Group defaultValue="sm">
        <div className="flex items-center gap-2">
          <RadioGroup.Item value="sm" id="size-sm" size="sm" />
          <label htmlFor="size-sm" className="text-ppx-sm cursor-pointer">
            Small
          </label>
        </div>
      </RadioGroup.Group>

      <RadioGroup.Group defaultValue="default">
        <div className="flex items-center gap-2">
          <RadioGroup.Item value="default" id="size-default" size="default" />
          <label htmlFor="size-default" className="text-ppx-sm cursor-pointer">
            Default
          </label>
        </div>
      </RadioGroup.Group>

      <RadioGroup.Group defaultValue="lg">
        <div className="flex items-center gap-2">
          <RadioGroup.Item value="lg" id="size-lg" size="lg" />
          <label htmlFor="size-lg" className="text-ppx-sm cursor-pointer">
            Large
          </label>
        </div>
      </RadioGroup.Group>
    </div>
  );
}

function RadioGroupWithDescriptionsDemo() {
  return (
    <RadioGroup.Group defaultValue="card">
      <div className="flex items-start gap-3">
        <RadioGroup.Item value="card" id="payment-card" className="mt-0.5" />
        <div className="flex flex-col gap-1">
          <label
            htmlFor="payment-card"
            className="text-ppx-sm cursor-pointer font-medium"
          >
            Credit Card
          </label>
          <p className="text-ppx-xs text-ppx-neutral-11">
            Pay with your credit or debit card
          </p>
        </div>
      </div>
      <div className="flex items-start gap-3">
        <RadioGroup.Item
          value="paypal"
          id="payment-paypal"
          className="mt-0.5"
        />
        <div className="flex flex-col gap-1">
          <label
            htmlFor="payment-paypal"
            className="text-ppx-sm cursor-pointer font-medium"
          >
            PayPal
          </label>
          <p className="text-ppx-xs text-ppx-neutral-11">
            Pay securely with your PayPal account
          </p>
        </div>
      </div>
      <div className="flex items-start gap-3">
        <RadioGroup.Item value="bank" id="payment-bank" className="mt-0.5" />
        <div className="flex flex-col gap-1">
          <label
            htmlFor="payment-bank"
            className="text-ppx-sm cursor-pointer font-medium"
          >
            Bank Transfer
          </label>
          <p className="text-ppx-xs text-ppx-neutral-11">
            Transfer directly from your bank account
          </p>
        </div>
      </div>
    </RadioGroup.Group>
  );
}

export const Basic = RadioGroupBasicDemo;
export const Horizontal = RadioGroupHorizontalDemo;
export const Sizes = RadioGroupSizesDemo;
export const WithDescriptions = RadioGroupWithDescriptionsDemo;
