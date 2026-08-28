import { Button, Input, Label, Tabs } from "@px-ui/core";

function TabsBasicDemo() {
  return (
    <Tabs.Root defaultValue="account">
      <Tabs.List>
        <Tabs.Trigger value="account">Account</Tabs.Trigger>
        <Tabs.Trigger value="password">Password</Tabs.Trigger>
        <Tabs.Trigger value="notifications">Notifications</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="account">
        <div className="p-4">
          <p className="text-ppx-sm">Manage your account settings and preferences.</p>
        </div>
      </Tabs.Content>
      <Tabs.Content value="password">
        <div className="p-4">
          <p className="text-ppx-sm">Change your password and security settings.</p>
        </div>
      </Tabs.Content>
      <Tabs.Content value="notifications">
        <div className="p-4">
          <p className="text-ppx-sm">Configure how you receive notifications.</p>
        </div>
      </Tabs.Content>
    </Tabs.Root>
  );
}

function TabsContentDemo() {
  return (
    <Tabs.Root defaultValue="profile" className="w-full max-w-md">
      <Tabs.List>
        <Tabs.Trigger value="profile">Profile</Tabs.Trigger>
        <Tabs.Trigger value="security">Security</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="profile">
        <div className="flex flex-col gap-4 p-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" defaultValue="John Doe" />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" defaultValue="john@example.com" />
          </div>
          <Button>Save Changes</Button>
        </div>
      </Tabs.Content>
      <Tabs.Content value="security">
        <div className="flex flex-col gap-4 p-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="current">Current Password</Label>
            <Input id="current" type="password" />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="new">New Password</Label>
            <Input id="new" type="password" />
          </div>
          <Button>Update Password</Button>
        </div>
      </Tabs.Content>
    </Tabs.Root>
  );
}

function TabsDisabledDemo() {
  return (
    <Tabs.Root defaultValue="available">
      <Tabs.List>
        <Tabs.Trigger value="available">Available</Tabs.Trigger>
        <Tabs.Trigger value="coming-soon" disabled>
          Coming Soon
        </Tabs.Trigger>
        <Tabs.Trigger value="maintenance" disabled>
          Maintenance
        </Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="available">
        <div className="p-4">
          <p className="text-ppx-sm">This feature is currently available.</p>
        </div>
      </Tabs.Content>
      <Tabs.Content value="coming-soon">
        <div className="p-4">
          <p className="text-ppx-sm">This feature is coming soon.</p>
        </div>
      </Tabs.Content>
      <Tabs.Content value="maintenance">
        <div className="p-4">
          <p className="text-ppx-sm">This feature is under maintenance.</p>
        </div>
      </Tabs.Content>
    </Tabs.Root>
  );
}

function TabsUnderlineDemo() {
  return (
    <Tabs.Root defaultValue="posts" variant="underline">
      <Tabs.List>
        <Tabs.Trigger value="posts">Posts</Tabs.Trigger>
        <Tabs.Trigger value="comments">Comments</Tabs.Trigger>
        <Tabs.Trigger value="likes">Likes</Tabs.Trigger>
        <Tabs.Trigger value="shares">Shares</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="posts">
        <div className="p-4">
          <p className="text-ppx-sm">Your published posts and articles.</p>
        </div>
      </Tabs.Content>
      <Tabs.Content value="comments">
        <div className="p-4">
          <p className="text-ppx-sm">Comments and discussions on your content.</p>
        </div>
      </Tabs.Content>
      <Tabs.Content value="likes">
        <div className="p-4">
          <p className="text-ppx-sm">Content you've liked or favorited.</p>
        </div>
      </Tabs.Content>
      <Tabs.Content value="shares">
        <div className="p-4">
          <p className="text-ppx-sm">Content you've shared with others.</p>
        </div>
      </Tabs.Content>
    </Tabs.Root>
  );
}

function TabsWithIconsDemo() {
  return (
    <Tabs.Root defaultValue="overview">
      <Tabs.List>
        <Tabs.Trigger value="overview">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect width="7" height="9" x="3" y="3" rx="1" />
            <rect width="7" height="5" x="14" y="3" rx="1" />
            <rect width="7" height="9" x="14" y="12" rx="1" />
            <rect width="7" height="5" x="3" y="16" rx="1" />
          </svg>
          Overview
        </Tabs.Trigger>
        <Tabs.Trigger value="analytics">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 3v18h18" />
            <path d="m19 9-5 5-4-4-3 3" />
          </svg>
          Analytics
        </Tabs.Trigger>
        <Tabs.Trigger value="settings">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          Settings
        </Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="overview">
        <div className="p-4">
          <p className="text-ppx-sm">Dashboard overview and key metrics.</p>
        </div>
      </Tabs.Content>
      <Tabs.Content value="analytics">
        <div className="p-4">
          <p className="text-ppx-sm">Detailed analytics and reports.</p>
        </div>
      </Tabs.Content>
      <Tabs.Content value="settings">
        <div className="p-4">
          <p className="text-ppx-sm">Application settings and configuration.</p>
        </div>
      </Tabs.Content>
    </Tabs.Root>
  );
}

export const Basic = TabsBasicDemo;
export const Content = TabsContentDemo;
export const Disabled = TabsDisabledDemo;
export const Underline = TabsUnderlineDemo;
export const WithIcons = TabsWithIconsDemo;
