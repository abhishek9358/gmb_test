import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";

interface ComparisonMetric {
  key: string;
  label: string;
  yourValue: number;
  competitorValue: number;
  allValue: number;
  format?: (value: number) => string;
  inverse?: boolean;
}

interface ComparisonTableProps {
  metrics: ComparisonMetric[];
  yourLabel: string;
  competitorLabel: string;
}

const getDeltaIcon = (delta: number, inverse = false) => {
  if (delta === 0) {
    return <Minus className="w-4 h-4 text-gray-400" />;
  }

  const isPositive = inverse ? delta < 0 : delta > 0;

  if (isPositive) {
    return <ArrowUpRight className="w-4 h-4 text-green-600" />;
  }

  return <ArrowDownRight className="w-4 h-4 text-red-600" />;
};

const getDeltaClass = (delta: number, inverse = false) => {
  if (delta === 0) {
    return "text-gray-500";
  }

  const isPositive = inverse ? delta < 0 : delta > 0;
  return isPositive ? "text-green-600" : "text-red-600";
};

const formatValue = (value: number, formatter?: (value: number) => string) => {
  if (Number.isNaN(value) || !Number.isFinite(value)) {
    return "-";
  }

  if (formatter) {
    return formatter(value);
  }

  return value.toFixed(1);
};

export function ComparisonTable({
  metrics,
  yourLabel,
  competitorLabel,
}: ComparisonTableProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg">
      <div className="grid grid-cols-4 gap-4 p-4 border-b border-gray-200 text-sm font-semibold text-gray-500 uppercase tracking-wide">
        <span>Metric</span>
        <span>{yourLabel}</span>
        <span>{competitorLabel}</span>
        <span>All Competitors</span>
      </div>
      <div className="divide-y divide-gray-200">
        {metrics.map((metric) => {
          const delta = metric.competitorValue - metric.yourValue;
          const formattedYour = formatValue(metric.yourValue, metric.format);
          const formattedCompetitor = formatValue(
            metric.competitorValue,
            metric.format,
          );
          const formattedAll = formatValue(metric.allValue, metric.format);

          return (
            <div
              key={metric.key}
              className="grid grid-cols-4 gap-4 p-4 text-sm text-gray-700"
            >
              <div className="font-medium text-gray-900">{metric.label}</div>
              <div>{formattedYour}</div>
              <div className="flex items-center gap-2">
                <span>{formattedCompetitor}</span>
                <span className={getDeltaClass(delta, metric.inverse)}>
                  {getDeltaIcon(delta, metric.inverse)}
                </span>
              </div>
              <div>{formattedAll}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
