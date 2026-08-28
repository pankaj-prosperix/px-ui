import { Button, Input, Label, Popover } from "@px-ui/core";

function PopoverBasicDemo() {
  return (
    <Popover.Root>
      <Popover.Trigger render={(props) => <Button {...props}>Open Popover</Button>} />
      <Popover.Content>
        <Popover.Header>
          <Popover.Title>Quick Actions</Popover.Title>
          <Popover.Description>
            Choose an action to perform
          </Popover.Description>
        </Popover.Header>
        <div className="flex flex-col gap-2 pt-4">
          <Button variant="outline" size="sm">
            View Details
          </Button>
          <Button variant="outline" size="sm">
            Edit Settings
          </Button>
          <Button variant="outline" size="sm">
            Download Report
          </Button>
        </div>
      </Popover.Content>
    </Popover.Root>
  );
}

function PopoverPositionsDemo() {
  return (
    <div className="flex items-center justify-center gap-4">
      <Popover.Root>
        <Popover.Trigger render={(props) => <Button {...props} variant="outline">Top</Button>} />
        <Popover.Content positionerProps={{ side: "top" }}>
          <p className="text-ppx-sm">Popover positioned on top</p>
        </Popover.Content>
      </Popover.Root>

      <Popover.Root>
        <Popover.Trigger render={(props) => <Button {...props} variant="outline">Bottom</Button>} />
        <Popover.Content positionerProps={{ side: "bottom" }}>
          <p className="text-ppx-sm">Popover positioned on bottom</p>
        </Popover.Content>
      </Popover.Root>

      <Popover.Root>
        <Popover.Trigger render={(props) => <Button {...props} variant="outline">Left</Button>} />
        <Popover.Content positionerProps={{ side: "left" }}>
          <p className="text-ppx-sm">Popover positioned on left</p>
        </Popover.Content>
      </Popover.Root>

      <Popover.Root>
        <Popover.Trigger render={(props) => <Button {...props} variant="outline">Right</Button>} />
        <Popover.Content positionerProps={{ side: "right" }}>
          <p className="text-ppx-sm">Popover positioned on right</p>
        </Popover.Content>
      </Popover.Root>
    </div>
  );
}

function PopoverWithCloseDemo() {
  return (
    <Popover.Root>
      <Popover.Trigger render={(props) => <Button {...props}>Show Info</Button>} />
      <Popover.Content>
        <div className="flex items-start justify-between gap-4">
          <Popover.Header>
            <Popover.Title>Information</Popover.Title>
            <Popover.Description>
              This is some helpful information about your account.
            </Popover.Description>
          </Popover.Header>
          <Popover.CloseIconButton />
        </div>
        <div className="pt-4">
          <p className="text-ppx-sm text-ppx-muted-foreground">
            Your account is currently active and all features are available.
          </p>
        </div>
      </Popover.Content>
    </Popover.Root>
  );
}

function PopoverWithFormDemo() {
  return (
    <Popover.Root>
      <Popover.Trigger render={(props) => <Button {...props}>Update Profile</Button>} />
      <Popover.Content className="w-80">
        <Popover.Header>
          <Popover.Title>Edit Profile</Popover.Title>
          <Popover.Description>
            Update your profile information
          </Popover.Description>
        </Popover.Header>
        <div className="flex flex-col gap-4 pt-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" defaultValue="John Doe" />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" defaultValue="john@example.com" />
          </div>
        </div>
        <Popover.Footer className="pt-4">
          <Popover.Close render={(props) => <Button {...props} variant="outline">Cancel</Button>} />
          <Button>Save Changes</Button>
        </Popover.Footer>
      </Popover.Content>
    </Popover.Root>
  );
}

export const Basic = PopoverBasicDemo;
export const Positions = PopoverPositionsDemo;
export const WithClose = PopoverWithCloseDemo;
export const WithForm = PopoverWithFormDemo;
