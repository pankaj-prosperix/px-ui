import { Menu } from "@px-ui/core";
import { useState } from "react";

function MenuBasicDemo() {
  return (
    <Menu.Root>
      <Menu.Trigger>Actions</Menu.Trigger>
      <Menu.Content>
        <Menu.Item>Edit</Menu.Item>
        <Menu.Item>Duplicate</Menu.Item>
        <Menu.Item>Archive</Menu.Item>
        <Menu.Separator />
        <Menu.Item>Delete</Menu.Item>
      </Menu.Content>
    </Menu.Root>
  );
}

function MenuRadioDemo() {
  const [theme, setTheme] = useState("light");

  return (
    <Menu.Root>
      <Menu.Trigger>Theme: {theme}</Menu.Trigger>
      <Menu.Content>
        <Menu.RadioGroup value={theme} onValueChange={setTheme}>
          <Menu.RadioItem value="light">Light</Menu.RadioItem>
          <Menu.RadioItem value="dark">Dark</Menu.RadioItem>
          <Menu.RadioItem value="system">System</Menu.RadioItem>
        </Menu.RadioGroup>
      </Menu.Content>
    </Menu.Root>
  );
}

function MenuSizesDemo() {
  return (
    <div className="flex items-center gap-4">
      <Menu.Root>
        <Menu.Trigger size="sm">Small Menu</Menu.Trigger>
        <Menu.Content>
          <Menu.Item>Edit</Menu.Item>
          <Menu.Item>Delete</Menu.Item>
        </Menu.Content>
      </Menu.Root>

      <Menu.Root>
        <Menu.Trigger size="md">Medium Menu</Menu.Trigger>
        <Menu.Content>
          <Menu.Item>Edit</Menu.Item>
          <Menu.Item>Delete</Menu.Item>
        </Menu.Content>
      </Menu.Root>

      <Menu.Root>
        <Menu.Trigger size="lg">Large Menu</Menu.Trigger>
        <Menu.Content>
          <Menu.Item>Edit</Menu.Item>
          <Menu.Item>Delete</Menu.Item>
        </Menu.Content>
      </Menu.Root>
    </div>
  );
}

function MenuWithGroupsDemo() {
  return (
    <Menu.Root>
      <Menu.Trigger>Options</Menu.Trigger>
      <Menu.Content>
        <Menu.Group>
          <Menu.GroupLabel>Editing</Menu.GroupLabel>
          <Menu.Item>Cut</Menu.Item>
          <Menu.Item>Copy</Menu.Item>
          <Menu.Item>Paste</Menu.Item>
        </Menu.Group>
        <Menu.Separator />
        <Menu.Group>
          <Menu.GroupLabel>View</Menu.GroupLabel>
          <Menu.Item>Zoom In</Menu.Item>
          <Menu.Item>Zoom Out</Menu.Item>
          <Menu.Item>Reset Zoom</Menu.Item>
        </Menu.Group>
      </Menu.Content>
    </Menu.Root>
  );
}

export const Basic = MenuBasicDemo;
export const Radio = MenuRadioDemo;
export const Sizes = MenuSizesDemo;
export const WithGroups = MenuWithGroupsDemo;
