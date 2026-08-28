import { Field, SelectField } from "@px-ui/core";
import { useState } from "react";

function SelectFieldBasicDemo() {
  const [value, setValue] = useState<string | null>(null);

  const items = [
    { id: "apple", label: "Apple" },
    { id: "banana", label: "Banana" },
    { id: "orange", label: "Orange" },
    { id: "mango", label: "Mango" },
    { id: "grape", label: "Grape" },
  ];

  return (
    <div className="w-full max-w-xs">
      <SelectField
        items={items}
        value={value}
        onValueChange={setValue}
        placeholder="Select a fruit"
      />
    </div>
  );
}

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

function SelectFieldCustomRenderDemo() {
  const [value, setValue] = useState<User | null>(null);

  const users: User[] = [
    { id: 1, name: "John Doe", email: "john@example.com", role: "Admin" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", role: "Editor" },
    { id: 3, name: "Bob Johnson", email: "bob@example.com", role: "Viewer" },
    { id: 4, name: "Alice Brown", email: "alice@example.com", role: "Editor" },
  ];

  return (
    <div className="w-full max-w-sm">
      <SelectField
        items={users}
        value={value}
        onValueChange={setValue}
        placeholder="Select a user"
        renderLabel={(user) => user.name}
        renderOption={(user) => (
          <div className="flex flex-col">
            <span className="font-medium">{user.name}</span>
            <span className="text-sm text-gray-11">{user.email}</span>
          </div>
        )}
      />
    </div>
  );
}

function SelectFieldSizesDemo() {
  const [smallValue, setSmallValue] = useState<string | null>(null);
  const [defaultValue, setDefaultValue] = useState<string | null>(null);

  const items = [
    { id: "option1", label: "Option 1" },
    { id: "option2", label: "Option 2" },
    { id: "option3", label: "Option 3" },
  ];

  return (
    <div className="flex flex-col gap-4 w-full max-w-xs">
      <SelectField
        items={items}
        value={smallValue}
        onValueChange={setSmallValue}
        placeholder="Small size"
        size="sm"
      />
      <SelectField
        items={items}
        value={defaultValue}
        onValueChange={setDefaultValue}
        placeholder="Default size"
        size="default"
      />
    </div>
  );
}

const countries = [
  { value: "us", label: "United States" },
  { value: "uk", label: "United Kingdom" },
  { value: "ca", label: "Canada" },
  { value: "au", label: "Australia" },
];

function SelectFieldWithFieldDemo() {
  const [value, setValue] = useState<any>(null);

  return (
    <Field.Root>
      <Field.Label htmlFor="country">Country</Field.Label>
      <SelectField
        items={countries}
        value={value}
        onValueChange={setValue}
        placeholder="Select your country"
      />
      <Field.Description>
        Select the country where you currently reside.
      </Field.Description>
    </Field.Root>
  );
}

export const Basic = SelectFieldBasicDemo;
export const CustomRender = SelectFieldCustomRenderDemo;
export const Sizes = SelectFieldSizesDemo;
export const WithField = SelectFieldWithFieldDemo;
