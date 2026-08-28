import { Checkbox, Input, Label, Switch } from "@px-ui/core";

function LabelBasicDemo() {
  return <Label htmlFor="email">Email address</Label>;
}

function LabelWithFieldDemo() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Label htmlFor="username">Username</Label>
        <Input id="username" placeholder="Enter your username" />
      </div>

      <div className="flex items-center gap-2">
        <Checkbox id="remember" />
        <Label htmlFor="remember">Remember me</Label>
      </div>

      <div className="flex items-center gap-2">
        <Switch id="newsletter" />
        <Label htmlFor="newsletter">Subscribe to newsletter</Label>
      </div>
    </div>
  );
}

export const Basic = LabelBasicDemo;
export const WithField = LabelWithFieldDemo;
