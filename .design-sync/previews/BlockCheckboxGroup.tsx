import { BlockCheckboxGroup } from "@px-ui/core";

function BlockCheckboxGroupBasicDemo() {
  return (
    <BlockCheckboxGroup.Group defaultValue={["email"]}>
      <BlockCheckboxGroup.Item value="email">
        <BlockCheckboxGroup.Header>
          <BlockCheckboxGroup.Title>Email Notifications</BlockCheckboxGroup.Title>
        </BlockCheckboxGroup.Header>
        <BlockCheckboxGroup.Description>
          Receive notifications via email when there's activity on your account
        </BlockCheckboxGroup.Description>
      </BlockCheckboxGroup.Item>

      <BlockCheckboxGroup.Item value="sms">
        <BlockCheckboxGroup.Header>
          <BlockCheckboxGroup.Title>SMS Notifications</BlockCheckboxGroup.Title>
        </BlockCheckboxGroup.Header>
        <BlockCheckboxGroup.Description>
          Get text messages for important updates and alerts
        </BlockCheckboxGroup.Description>
      </BlockCheckboxGroup.Item>
    </BlockCheckboxGroup.Group>
  );
}

function BlockCheckboxGroupMultipleDemo() {
  return (
    <BlockCheckboxGroup.Group defaultValue={["react", "typescript", "tailwind"]}>
      <BlockCheckboxGroup.Item value="react">
        <BlockCheckboxGroup.Header>
          <BlockCheckboxGroup.Title>React</BlockCheckboxGroup.Title>
        </BlockCheckboxGroup.Header>
        <BlockCheckboxGroup.Description>
          A JavaScript library for building user interfaces
        </BlockCheckboxGroup.Description>
      </BlockCheckboxGroup.Item>

      <BlockCheckboxGroup.Item value="typescript">
        <BlockCheckboxGroup.Header>
          <BlockCheckboxGroup.Title>TypeScript</BlockCheckboxGroup.Title>
        </BlockCheckboxGroup.Header>
        <BlockCheckboxGroup.Description>
          Typed superset of JavaScript that compiles to plain JavaScript
        </BlockCheckboxGroup.Description>
      </BlockCheckboxGroup.Item>

      <BlockCheckboxGroup.Item value="tailwind">
        <BlockCheckboxGroup.Header>
          <BlockCheckboxGroup.Title>Tailwind CSS</BlockCheckboxGroup.Title>
        </BlockCheckboxGroup.Header>
        <BlockCheckboxGroup.Description>
          Utility-first CSS framework for rapidly building custom designs
        </BlockCheckboxGroup.Description>
      </BlockCheckboxGroup.Item>
    </BlockCheckboxGroup.Group>
  );
}

function BlockCheckboxGroupWithIconsDemo() {
  return (
    <BlockCheckboxGroup.Group defaultValue={["pro"]}>
      <BlockCheckboxGroup.Item value="basic">
        <BlockCheckboxGroup.Header>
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
          <BlockCheckboxGroup.Title>Basic Plan</BlockCheckboxGroup.Title>
        </BlockCheckboxGroup.Header>
        <BlockCheckboxGroup.Description>
          Perfect for individuals and small projects. Includes core features.
        </BlockCheckboxGroup.Description>
      </BlockCheckboxGroup.Item>

      <BlockCheckboxGroup.Item value="pro">
        <BlockCheckboxGroup.Header>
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
          <BlockCheckboxGroup.Title>Pro Plan</BlockCheckboxGroup.Title>
        </BlockCheckboxGroup.Header>
        <BlockCheckboxGroup.Description>
          For growing teams. Includes advanced features and priority support.
        </BlockCheckboxGroup.Description>
      </BlockCheckboxGroup.Item>
    </BlockCheckboxGroup.Group>
  );
}

export const Basic = BlockCheckboxGroupBasicDemo;
export const Multiple = BlockCheckboxGroupMultipleDemo;
export const WithIcons = BlockCheckboxGroupWithIconsDemo;
