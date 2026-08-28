import { Select } from "@px-ui/core";
import { useState } from "react";

function SelectBasicDemo() {
  const [value, setValue] = useState<string | null>(null);

  return (
    <Select.Root value={value} onValueChange={setValue}>
      <Select.Trigger>
        <Select.Value placeholder="Select a fruit" />
      </Select.Trigger>
      <Select.Content>
        <Select.List>
          <Select.Item value="apple">Apple</Select.Item>
          <Select.Item value="banana">Banana</Select.Item>
          <Select.Item value="orange">Orange</Select.Item>
          <Select.Item value="grape">Grape</Select.Item>
          <Select.Item value="mango">Mango</Select.Item>
        </Select.List>
      </Select.Content>
    </Select.Root>
  );
}

function SelectDisabledDemo() {
  return (
    <Select.Root value="apple" disabled>
      <Select.Trigger>
        <Select.Value placeholder="Select a fruit" />
      </Select.Trigger>
      <Select.Content>
        <Select.List>
          <Select.Item value="apple">Apple</Select.Item>
          <Select.Item value="banana">Banana</Select.Item>
          <Select.Item value="orange">Orange</Select.Item>
        </Select.List>
      </Select.Content>
    </Select.Root>
  );
}

function SelectMultipleDemo() {
  const [value, setValue] = useState<string[]>([]);

  return (
    <Select.Root multiple value={value} onValueChange={setValue}>
      <Select.Trigger>
        <Select.Value placeholder="Select technologies">
          {(selectedValues: string[]) => {
            if (!selectedValues || selectedValues.length === 0) {
              return "Select technologies";
            }
            const maxItems = 2;
            const displayValues = selectedValues.slice(0, maxItems).join(", ");
            const remaining = selectedValues.length - maxItems;
            return remaining > 0
              ? `${displayValues} (+${remaining})`
              : displayValues;
          }}
        </Select.Value>
      </Select.Trigger>
      <Select.Content>
        <Select.List>
          <Select.MultiItem value="react">React</Select.MultiItem>
          <Select.MultiItem value="vue">Vue</Select.MultiItem>
          <Select.MultiItem value="angular">Angular</Select.MultiItem>
          <Select.MultiItem value="svelte">Svelte</Select.MultiItem>
          <Select.MultiItem value="solid">Solid</Select.MultiItem>
        </Select.List>
      </Select.Content>
    </Select.Root>
  );
}

function SelectSizesDemo() {
  const [value1, setValue1] = useState<string | null>(null);
  const [value2, setValue2] = useState<string | null>(null);

  return (
    <div className="flex flex-col gap-4 w-full max-w-md">
      <Select.Root value={value1} onValueChange={setValue1}>
        <Select.Trigger size="sm">
          <Select.Value placeholder="Small" />
        </Select.Trigger>
        <Select.Content>
          <Select.List>
            <Select.Item value="1">Option 1</Select.Item>
            <Select.Item value="2">Option 2</Select.Item>
            <Select.Item value="3">Option 3</Select.Item>
          </Select.List>
        </Select.Content>
      </Select.Root>

      <Select.Root value={value2} onValueChange={setValue2}>
        <Select.Trigger size="default">
          <Select.Value placeholder="Default" />
        </Select.Trigger>
        <Select.Content>
          <Select.List>
            <Select.Item value="1">Option 1</Select.Item>
            <Select.Item value="2">Option 2</Select.Item>
            <Select.Item value="3">Option 3</Select.Item>
          </Select.List>
        </Select.Content>
      </Select.Root>
    </div>
  );
}

export const Basic = SelectBasicDemo;
export const Disabled = SelectDisabledDemo;
export const Multiple = SelectMultipleDemo;
export const Sizes = SelectSizesDemo;
