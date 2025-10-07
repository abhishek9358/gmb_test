import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface TimeSeriesEntry {
  month: string;
  reviews: number;
}

interface TimeSeriesChartProps {
  selectedSeries: TimeSeriesEntry[];
  multiSeries: Record<string, string | number>[];
  mode: "single" | "comparison";
  onModeChange: (mode: "single" | "comparison") => void;
  colorMap: Record<string, string>;
  selectedCompetitorName: string;
}

export function TimeSeriesChart({
  selectedSeries,
  multiSeries,
  mode,
  onModeChange,
  colorMap,
  selectedCompetitorName,
}: TimeSeriesChartProps) {
  const competitorKeys = Object.keys(colorMap);

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Review trends</h3>
          <p className="text-sm text-gray-500">
            Past {selectedSeries.length} months
          </p>
        </div>
        <ToggleGroup
          type="single"
          value={mode}
          onValueChange={(value) => {
            if (value) {
              onModeChange(value as "single" | "comparison");
            }
          }}
          className="bg-gray-100 rounded-md p-1"
        >
          <ToggleGroupItem value="single" className="px-3 py-1 text-sm">
            {selectedCompetitorName}
          </ToggleGroupItem>
          <ToggleGroupItem value="comparison" className="px-3 py-1 text-sm">
            Comparison
          </ToggleGroupItem>
        </ToggleGroup>
      </div>

      <div className="flex-1">
        {mode === "single" ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={selectedSeries}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis allowDecimals={false} stroke="#6b7280" />
              <Tooltip cursor={{ fill: "rgba(59, 130, 246, 0.1)" }} />
              <Bar dataKey="reviews" fill="#3b82f6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={multiSeries}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis allowDecimals={false} stroke="#6b7280" />
              <Tooltip />
              <Legend />
              {competitorKeys.map((key) => (
                <Line
                  key={key}
                  type="monotone"
                  dataKey={key}
                  stroke={colorMap[key]}
                  strokeWidth={2}
                  dot={false}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
