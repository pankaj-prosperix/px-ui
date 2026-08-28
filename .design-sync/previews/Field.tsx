import { Field, Input, Label, Switch } from "@px-ui/core";

function FieldBasicDemo() {
  return (
    <Field.Root>
      <Field.Label htmlFor="email">Email</Field.Label>
      <Input id="email" type="email" placeholder="Enter your email" />
      <Field.Description>
        We'll never share your email with anyone else.
      </Field.Description>
    </Field.Root>
  );
}

function FieldGroupDemo() {
  return (
    <Field.Group>
      <Field.Root>
        <Field.Label htmlFor="firstName">First Name</Field.Label>
        <Input id="firstName" placeholder="John" />
      </Field.Root>

      <Field.Root>
        <Field.Label htmlFor="lastName">Last Name</Field.Label>
        <Input id="lastName" placeholder="Doe" />
      </Field.Root>

      <Field.Root>
        <Field.Label htmlFor="email">Email</Field.Label>
        <Input id="email" type="email" placeholder="john@example.com" />
        <Field.Description>
          We'll never share your email with anyone else.
        </Field.Description>
      </Field.Root>
    </Field.Group>
  );
}

function FieldHorizontalDemo() {
  return (
    <div className="flex flex-col gap-4 w-full max-w-2xl">
      <Field.Root orientation="horizontal">
        <Field.Content>
          <Field.Title>Full Name</Field.Title>
          <Field.Description>Enter your first and last name</Field.Description>
        </Field.Content>
        <Input placeholder="John Doe" />
      </Field.Root>

      <Field.Root orientation="horizontal">
        <Field.Content>
          <Field.Title>Email Notifications</Field.Title>
          <Field.Description>
            Receive email updates about your account
          </Field.Description>
        </Field.Content>
        <Switch />
      </Field.Root>
    </div>
  );
}

function FieldWithErrorDemo() {
  return (
    <Field.Root data-invalid="true">
      <Field.Label htmlFor="username">Username</Field.Label>
      <Input id="username" aria-invalid="true" placeholder="Enter username" />
      <Field.Error>Username must be at least 3 characters long</Field.Error>
    </Field.Root>
  );
}

export const Basic = FieldBasicDemo;
export const Group = FieldGroupDemo;
export const Horizontal = FieldHorizontalDemo;
export const WithError = FieldWithErrorDemo;
