import { BlockRadioGroup } from "@px-ui/core";

function BlockRadioGroupBasicDemo() {
  return (
    <BlockRadioGroup.Group defaultValue="standard">
      <BlockRadioGroup.Item value="standard">
        <BlockRadioGroup.Header>
          <BlockRadioGroup.Title>Standard Shipping</BlockRadioGroup.Title>
        </BlockRadioGroup.Header>
        <BlockRadioGroup.Description>
          Delivery in 5-7 business days · Free
        </BlockRadioGroup.Description>
      </BlockRadioGroup.Item>

      <BlockRadioGroup.Item value="express">
        <BlockRadioGroup.Header>
          <BlockRadioGroup.Title>Express Shipping</BlockRadioGroup.Title>
        </BlockRadioGroup.Header>
        <BlockRadioGroup.Description>
          Delivery in 2-3 business days · $9.99
        </BlockRadioGroup.Description>
      </BlockRadioGroup.Item>
    </BlockRadioGroup.Group>
  );
}

function BlockRadioGroupSelectionDemo() {
  return (
    <BlockRadioGroup.Group defaultValue="card">
      <BlockRadioGroup.Item value="card">
        <BlockRadioGroup.Header>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect width="20" height="14" x="2" y="5" rx="2" />
            <line x1="2" x2="22" y1="10" y2="10" />
          </svg>
          <BlockRadioGroup.Title>Credit Card</BlockRadioGroup.Title>
        </BlockRadioGroup.Header>
        <BlockRadioGroup.Description>
          Pay securely with your credit or debit card
        </BlockRadioGroup.Description>
      </BlockRadioGroup.Item>

      <BlockRadioGroup.Item value="paypal">
        <BlockRadioGroup.Header>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
            <path d="M12 17h.01" />
          </svg>
          <BlockRadioGroup.Title>PayPal</BlockRadioGroup.Title>
        </BlockRadioGroup.Header>
        <BlockRadioGroup.Description>
          Fast and secure payment through your PayPal account
        </BlockRadioGroup.Description>
      </BlockRadioGroup.Item>
    </BlockRadioGroup.Group>
  );
}

function BlockRadioGroupWithIconsDemo() {
  return (
    <BlockRadioGroup.Group defaultValue="pro">
      <BlockRadioGroup.Item value="free">
        <BlockRadioGroup.Header>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-ppx-neutral-11"
          >
            <path d="M18 20a6 6 0 0 0-12 0" />
            <circle cx="12" cy="10" r="4" />
          </svg>
          <BlockRadioGroup.Title>Free Plan</BlockRadioGroup.Title>
        </BlockRadioGroup.Header>
        <BlockRadioGroup.Description>
          $0/month · Perfect for trying out our service
        </BlockRadioGroup.Description>
      </BlockRadioGroup.Item>

      <BlockRadioGroup.Item value="pro">
        <BlockRadioGroup.Header>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-ppx-primary-5"
          >
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
          <BlockRadioGroup.Title>Pro Plan</BlockRadioGroup.Title>
        </BlockRadioGroup.Header>
        <BlockRadioGroup.Description>
          $29/month · Advanced features and priority support
        </BlockRadioGroup.Description>
      </BlockRadioGroup.Item>

      <BlockRadioGroup.Item value="enterprise">
        <BlockRadioGroup.Header>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-ppx-neutral-11"
          >
            <path d="M3 21h18" />
            <path d="M3 10h18" />
            <path d="M5 6h14" />
            <path d="M4 3h16v18H4z" />
          </svg>
          <BlockRadioGroup.Title>Enterprise Plan</BlockRadioGroup.Title>
        </BlockRadioGroup.Header>
        <BlockRadioGroup.Description>
          Custom pricing · Tailored solutions for large organizations
        </BlockRadioGroup.Description>
      </BlockRadioGroup.Item>
    </BlockRadioGroup.Group>
  );
}

export const Basic = BlockRadioGroupBasicDemo;
export const Selection = BlockRadioGroupSelectionDemo;
export const WithIcons = BlockRadioGroupWithIconsDemo;
