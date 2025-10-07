import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

interface PlaceIdInputProps {
  onSubmit: (placeId: string) => Promise<boolean> | boolean;
  isLoading?: boolean;
}

export function PlaceIdInput({
  onSubmit,
  isLoading = false,
}: PlaceIdInputProps) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");

  const handleSubmit = async () => {
    if (!value.trim()) {
      return;
    }

    const shouldClose = await onSubmit(value.trim());
    if (shouldClose) {
      setValue("");
      setOpen(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="gap-2">
          <span className="text-lg leading-none">+</span>
          Add Competitor
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add competitor by Place ID</DialogTitle>
          <DialogDescription>
            Enter a valid Google Business Place ID to import competitor review
            data.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-2">
          <label
            htmlFor="place-id"
            className="text-sm font-medium text-muted-foreground"
          >
            Place ID
          </label>
          <Input
            id="place-id"
            placeholder="e.g. bright-smile-001"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            disabled={isLoading}
          />
        </div>
        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => setOpen(false)}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={isLoading}>
            {isLoading ? "Adding..." : "Add competitor"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
