import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Menu,
  MenuTrigger,
  MenuContent,
  MenuItem,
  MenuSeparator,
  Tooltip,
  Alert,
  Badge,
  Progress,
  Spinner,
  EmptyState,
  Stepper,
  Countdown,
  NotificationBanner,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "../src";

const meta: Meta = { title: "Components/Overlays & Feedback", tags: ["autodocs"] };
export default meta;

function SuiteDemo() {
  const [alertOpen, setAlertOpen] = React.useState(false);
  const deadline = React.useMemo(() => Date.now() + 1000 * 60 * 60 * 26, []);
  return (
      <div style={{ display: "grid", gap: 20, maxWidth: 640 }}>
        <NotificationBanner
          tone="warning"
          title="Sunset window open"
          description="Recovery keys remain spendable for 72 hours."
        />
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <Dialog>
            <DialogTrigger asChild>
              <Button>Open dialog</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Confirm recovery</DialogTitle>
                <DialogDescription>
                  This publishes a wind-down notice to Scan.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button variant="secondary">Cancel</Button>
                <Button>Confirm</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="secondary">Open sheet</Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Approve transaction</SheetTitle>
                <SheetDescription>macOS-style modal sheet for Vault.</SheetDescription>
              </SheetHeader>
              <div style={{ padding: "1rem 1.15rem" }}>Transfer 2.5 MON to treasury.</div>
              <SheetFooter>
                <Button variant="secondary">Reject</Button>
                <Button>Approve</Button>
              </SheetFooter>
            </SheetContent>
          </Sheet>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="ghost">Popover</Button>
            </PopoverTrigger>
            <PopoverContent>Inspector peek content</PopoverContent>
          </Popover>
          <Menu>
            <MenuTrigger asChild>
              <Button variant="secondary">Menu</Button>
            </MenuTrigger>
            <MenuContent>
              <MenuItem>Copy address</MenuItem>
              <MenuItem>View on explorer</MenuItem>
              <MenuSeparator />
              <MenuItem destructive>Disconnect</MenuItem>
            </MenuContent>
          </Menu>
          <Tooltip content="Hybrid ECDSA + ML-DSA">
            <Button variant="ghost">Tooltip</Button>
          </Tooltip>
          <Button variant="destructive" onClick={() => setAlertOpen(true)}>
            Alert
          </Button>
        </div>
        <Alert
          open={alertOpen}
          onOpenChange={setAlertOpen}
          tone="danger"
          title="Revoke agent session?"
          description="Guard will refuse further tool calls from this agent."
          confirmLabel="Revoke"
        />
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <Badge tone="accent">Monad</Badge>
          <Badge tone="success">Verified</Badge>
          <Spinner />
        </div>
        <Progress value={64} label="Migration" />
        <Stepper
          current={1}
          steps={[
            { id: "1", label: "Detect", description: "Find accounts" },
            { id: "2", label: "Review", description: "Confirm set" },
            { id: "3", label: "Migrate", description: "Submit txs" },
          ]}
        />
        <Countdown deadline={deadline} label="Timelock unlocks in" />
        <Tabs defaultValue="one">
          <TabsList>
            <TabsTrigger value="one">Queue</TabsTrigger>
            <TabsTrigger value="two">History</TabsTrigger>
          </TabsList>
          <TabsContent value="one">Pending approvals</TabsContent>
          <TabsContent value="two">Past activity</TabsContent>
        </Tabs>
        <EmptyState
          icon="◌"
          title="No queued transactions"
          description="When Vault signers propose a move, it will appear here."
          action={<Button>New proposal</Button>}
        />
      </div>
  );
}

export const Suite: StoryObj = {
  render: () => <SuiteDemo />,
};
