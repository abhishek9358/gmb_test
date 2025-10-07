import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface CompetitorSelectorProps {
  options: { place_id: string; place_name: string }[];
  value: string;
  onValueChange: (value: string) => void;
}

export function CompetitorSelector({
  options,
  value,
  onValueChange,
}: CompetitorSelectorProps) {
  return (
    <div className="w-72">
      <Select value={value} onValueChange={onValueChange}>
        <SelectTrigger>
          <SelectValue placeholder="Select competitor" />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.place_id} value={option.place_id}>
              {option.place_name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
