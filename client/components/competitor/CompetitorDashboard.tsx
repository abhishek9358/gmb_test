import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  buildMultiEntitySeries,
  buildMonthlySeries,
  buildRatingBuckets,
  calculateMetrics,
  filterReviewsByMonths,
  normalizeReviewEntity,
  type MetricsSummary,
  type NormalizedReviewEntity,
  type ParsedReviewRecord,
} from "@/lib/review-analytics";
import {
  competitorCatalog,
  initialCompetitorIds,
  yourBusinessEntity,
} from "@/lib/mock-competitor-data";
import { CompetitorSelector } from "./CompetitorSelector";
import { PlaceIdInput } from "./PlaceIdInput";
import { ComparisonTable } from "./ComparisonTable";
import { CompetitorReviewCard } from "./CompetitorReviewCard";
import { TimeSeriesChart } from "./TimeSeriesChart";
import { toast } from "@/hooks/use-toast";
import {
  ArrowDownRight,
  ArrowUpRight,
  Download,
  MessageSquare,
  Reply,
  Star,
  TrendingUp,
} from "lucide-react";

const timeRangeOptions = [1, 2, 3, 4, 6];
const colorPalette = ["#2563eb", "#16a34a", "#f97316", "#9333ea", "#0ea5e9"];

const emptyMetrics: MetricsSummary = {
  averageRating: 0,
  highestRatingCount: 0,
  last30DayReviews: 0,
  lowestRatingCount: 0,
  monthlyAverage: 0,
  responseRate: 0,
  totalReviews: 0,
  trendPercentage: null,
};

const formatInteger = (value: number) => Math.round(value).toLocaleString();
const formatPercentage = (value: number) => `${Math.round(value)}%`;
const formatOneDecimal = (value: number) => value.toFixed(1);

const buildColorMap = (entities: NormalizedReviewEntity[]) => {
  const map: Record<string, string> = {};
  entities.forEach((entity, index) => {
    map[entity.place_name] = colorPalette[index % colorPalette.length];
  });
  return map;
};

const sortReviewsByDateDesc = (reviews: ParsedReviewRecord[]) =>
  [...reviews].sort((a, b) => b.parsedDate.getTime() - a.parsedDate.getTime());

export function CompetitorDashboard() {
  const referenceDate = useMemo(() => new Date(), []);

  const initialCompetitors: NormalizedReviewEntity[] = useMemo(() => {
    return initialCompetitorIds
      .map((placeId) => competitorCatalog[placeId])
      .filter(Boolean)
      .map((entity) => normalizeReviewEntity(entity, referenceDate));
  }, [referenceDate]);

  const [competitors, setCompetitors] =
    useState<NormalizedReviewEntity[]>(initialCompetitors);
  const [selectedCompetitorId, setSelectedCompetitorId] = useState(
    initialCompetitors[0]?.place_id ?? "",
  );
  const [months, setMonths] = useState<number>(6);
  const [chartMode, setChartMode] = useState<"single" | "comparison">("single");
  const [isLoading, setIsLoading] = useState(false);

  const yourBusiness = useMemo(
    () => normalizeReviewEntity(yourBusinessEntity, referenceDate),
    [referenceDate],
  );

  const competitorAnalytics = useMemo(
    () =>
      competitors.map((entity) => {
        const filtered = filterReviewsByMonths(
          entity.reviews,
          months,
          referenceDate,
        );
        return {
          entity,
          filtered,
          metrics: calculateMetrics(
            filtered,
            entity.reviews,
            months,
            referenceDate,
          ),
        };
      }),
    [competitors, months, referenceDate],
  );

  const selectedAnalytics =
    competitorAnalytics.find(
      (item) => item.entity.place_id === selectedCompetitorId,
    ) ?? competitorAnalytics[0];

  const selectedMetrics = selectedAnalytics?.metrics ?? emptyMetrics;
  const selectedName = selectedAnalytics?.entity.place_name ?? "Competitor";

  const yourFiltered = useMemo(
    () => filterReviewsByMonths(yourBusiness.reviews, months, referenceDate),
    [yourBusiness, months, referenceDate],
  );

  const yourMetrics = useMemo(
    () =>
      calculateMetrics(
        yourFiltered,
        yourBusiness.reviews,
        months,
        referenceDate,
      ),
    [yourFiltered, yourBusiness, months, referenceDate],
  );

  const aggregatedFiltered = useMemo(
    () => competitorAnalytics.flatMap((analytics) => analytics.filtered),
    [competitorAnalytics],
  );

  const aggregatedAllReviews = useMemo(
    () => competitors.flatMap((entity) => entity.reviews),
    [competitors],
  );

  const aggregatedMetrics = useMemo(
    () =>
      calculateMetrics(
        aggregatedFiltered,
        aggregatedAllReviews,
        months,
        referenceDate,
      ),
    [aggregatedFiltered, aggregatedAllReviews, months, referenceDate],
  );

  const ratingDistribution = useMemo(
    () => buildRatingBuckets(selectedAnalytics?.filtered ?? []),
    [selectedAnalytics],
  );

  const latestReviews = useMemo(() => {
    if (!selectedAnalytics) {
      return [];
    }

    return sortReviewsByDateDesc(selectedAnalytics.filtered).slice(0, 5);
  }, [selectedAnalytics]);

  const singleSeries = useMemo(
    () =>
      selectedAnalytics
        ? buildMonthlySeries(
            selectedAnalytics.entity.reviews,
            months,
            referenceDate,
          )
        : [],
    [selectedAnalytics, months, referenceDate],
  );

  const multiSeriesEntities = useMemo(
    () => [yourBusiness, ...competitors],
    [yourBusiness, competitors],
  );

  const multiSeries = useMemo(
    () => buildMultiEntitySeries(multiSeriesEntities, months, referenceDate),
    [multiSeriesEntities, months, referenceDate],
  );

  const colorMap = useMemo(
    () => buildColorMap(multiSeriesEntities),
    [multiSeriesEntities],
  );

  const competitorOptions = useMemo(
    () =>
      competitors.map((competitor) => ({
        place_id: competitor.place_id,
        place_name: competitor.place_name,
      })),
    [competitors],
  );

  const metricsForComparison = useMemo(
    () => [
      {
        key: "total-reviews",
        label: "Total Reviews",
        yourValue: yourMetrics.totalReviews,
        competitorValue: selectedMetrics.totalReviews,
        allValue: aggregatedMetrics.totalReviews,
        format: formatInteger,
      },
      {
        key: "average-rating",
        label: "Average Rating",
        yourValue: yourMetrics.averageRating,
        competitorValue: selectedMetrics.averageRating,
        allValue: aggregatedMetrics.averageRating,
        format: formatOneDecimal,
      },
      {
        key: "response-rate",
        label: "Response Rate",
        yourValue: yourMetrics.responseRate,
        competitorValue: selectedMetrics.responseRate,
        allValue: aggregatedMetrics.responseRate,
        format: formatPercentage,
      },
      {
        key: "last-30-days",
        label: "Reviews (last 30 days)",
        yourValue: yourMetrics.last30DayReviews,
        competitorValue: selectedMetrics.last30DayReviews,
        allValue: aggregatedMetrics.last30DayReviews,
        format: formatInteger,
      },
      {
        key: "highest-rating-count",
        label: "Highest Rating Count",
        yourValue: yourMetrics.highestRatingCount,
        competitorValue: selectedMetrics.highestRatingCount,
        allValue: aggregatedMetrics.highestRatingCount,
        format: formatInteger,
      },
      {
        key: "lowest-rating-count",
        label: "Lowest Rating Count",
        yourValue: yourMetrics.lowestRatingCount,
        competitorValue: selectedMetrics.lowestRatingCount,
        allValue: aggregatedMetrics.lowestRatingCount,
        format: formatInteger,
        inverse: true,
      },
    ],
    [aggregatedMetrics, selectedMetrics, yourMetrics],
  );

  const handleAddCompetitor = async (placeId: string) => {
    setIsLoading(true);
    try {
      if (competitors.some((competitor) => competitor.place_id === placeId)) {
        toast({
          title: "Competitor already added",
          description: "This competitor is already available in the dashboard.",
        });
        return false;
      }

      const candidate = competitorCatalog[placeId];

      if (!candidate) {
        toast({
          title: "Competitor not found",
          description: "No mock data is available for the provided Place ID.",
          variant: "destructive",
        });
        return false;
      }

      const normalized = normalizeReviewEntity(candidate, referenceDate);

      setCompetitors((prev) => [...prev, normalized]);
      setSelectedCompetitorId(normalized.place_id);
      setChartMode("single");

      toast({
        title: "Competitor added",
        description: `${normalized.place_name} has been added to the analysis dashboard.`,
      });

      return true;
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownloadReport = () => {
    if (!selectedAnalytics || typeof window === "undefined") {
      return;
    }

    const rows: (string | number)[][] = [
      [
        "Metric",
        yourBusiness.place_name,
        selectedAnalytics.entity.place_name,
        "All Competitors",
      ],
      [
        "Total Reviews",
        formatInteger(yourMetrics.totalReviews),
        formatInteger(selectedMetrics.totalReviews),
        formatInteger(aggregatedMetrics.totalReviews),
      ],
      [
        "Average Rating",
        formatOneDecimal(yourMetrics.averageRating),
        formatOneDecimal(selectedMetrics.averageRating),
        formatOneDecimal(aggregatedMetrics.averageRating),
      ],
      [
        "Response Rate",
        formatPercentage(yourMetrics.responseRate),
        formatPercentage(selectedMetrics.responseRate),
        formatPercentage(aggregatedMetrics.responseRate),
      ],
      [
        "Reviews (last 30 days)",
        formatInteger(yourMetrics.last30DayReviews),
        formatInteger(selectedMetrics.last30DayReviews),
        formatInteger(aggregatedMetrics.last30DayReviews),
      ],
      [
        "Highest Rating Count",
        formatInteger(yourMetrics.highestRatingCount),
        formatInteger(selectedMetrics.highestRatingCount),
        formatInteger(aggregatedMetrics.highestRatingCount),
      ],
      [
        "Lowest Rating Count",
        formatInteger(yourMetrics.lowestRatingCount),
        formatInteger(selectedMetrics.lowestRatingCount),
        formatInteger(aggregatedMetrics.lowestRatingCount),
      ],
    ];

    const csv = rows
      .map((row) =>
        row
          .map((value) => {
            const stringValue = String(value).replace(/"/g, '""');
            return `"${stringValue}"`;
          })
          .join(","),
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `competitor-analysis-${selectedAnalytics.entity.place_name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")}.csv`;
    link.click();
    URL.revokeObjectURL(url);

    toast({
      title: "Report download started",
      description: "The competitor analysis has been exported to CSV.",
    });
  };

  const metricCards = [
    {
      key: "total-reviews",
      label: "Total Reviews",
      value: formatInteger(selectedMetrics.totalReviews),
      icon: MessageSquare,
      trend: selectedMetrics.trendPercentage,
    },
    {
      key: "average-rating",
      label: "Average Rating",
      value: formatOneDecimal(selectedMetrics.averageRating),
      icon: Star,
      renderExtra: () => (
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, index) => (
            <Star
              key={index}
              className={`w-4 h-4 ${
                index < Math.round(selectedMetrics.averageRating)
                  ? "text-yellow-400 fill-current"
                  : "text-gray-200"
              }`}
            />
          ))}
        </div>
      ),
    },
    {
      key: "response-rate",
      label: "Response Rate",
      value: formatPercentage(selectedMetrics.responseRate),
      icon: Reply,
      helper: `${formatInteger(selectedMetrics.last30DayReviews)} reviews in last 30 days`,
    },
    {
      key: "monthly-average",
      label: "Review Velocity",
      value: formatOneDecimal(selectedMetrics.monthlyAverage),
      icon: TrendingUp,
      helper: "Avg reviews per month",
    },
  ];

  const renderTrend = (trend?: number | null) => {
    if (trend === null || trend === undefined) {
      return <span className="text-xs text-gray-500">No previous data</span>;
    }

    const isPositive = trend >= 0;
    const Icon = isPositive ? ArrowUpRight : ArrowDownRight;

    return (
      <span
        className={`flex items-center gap-1 text-xs font-medium ${
          isPositive ? "text-green-600" : "text-red-600"
        }`}
      >
        <Icon className="w-4 h-4" />
        {`${Math.abs(trend).toFixed(1)}% vs prev ${months}m`}
      </span>
    );
  };

  return (
    <div className="p-6 bg-gray-50 min-h-full space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm font-semibold text-gbp-blue-600 uppercase tracking-wide">
            Competitor Analysis
          </p>
          <h1 className="text-3xl font-bold text-gray-900 mt-1">
            {selectedName}
          </h1>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <CompetitorSelector
            options={competitorOptions}
            value={selectedCompetitorId}
            onValueChange={(value) => setSelectedCompetitorId(value)}
          />
          <PlaceIdInput onSubmit={handleAddCompetitor} isLoading={isLoading} />
          <Button onClick={handleDownloadReport} className="whitespace-nowrap">
            <Download className="w-4 h-4" />
            Download Report
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <span className="text-sm font-medium text-gray-600">Time range:</span>
        <ToggleGroup
          type="single"
          value={String(months)}
          onValueChange={(value) => {
            if (!value) return;
            setMonths(Number.parseInt(value, 10));
          }}
          className="bg-white border border-gray-200 rounded-md p-1"
        >
          {timeRangeOptions.map((option) => (
            <ToggleGroupItem
              key={option}
              value={String(option)}
              className="px-3 py-1 text-sm"
            >
              {option}m
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {metricCards.map((card) => {
          const Icon = card.icon;
          return (
            <Card key={card.key} className="bg-white border border-gray-200">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-500">
                  {card.label}
                </CardTitle>
                <div className="w-10 h-10 rounded-lg bg-gbp-blue-50 flex items-center justify-center text-gbp-blue-600">
                  <Icon className="w-5 h-5" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900">
                  {card.value}
                </div>
                {card.renderExtra ? (
                  <div className="mt-2">{card.renderExtra()}</div>
                ) : null}
                {card.trend !== undefined ? (
                  <div className="mt-2">{renderTrend(card.trend)}</div>
                ) : null}
                {card.helper ? (
                  <p className="text-xs text-gray-500 mt-2">{card.helper}</p>
                ) : null}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 h-96">
          <TimeSeriesChart
            selectedSeries={singleSeries}
            multiSeries={multiSeries}
            mode={chartMode}
            onModeChange={setChartMode}
            colorMap={colorMap}
            selectedCompetitorName={selectedName}
          />
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Rating distribution
          </h3>
          <div className="space-y-4">
            {ratingDistribution.map((bucket) => (
              <div key={bucket.rating} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1">
                    <span className="font-medium text-gray-700">
                      {bucket.rating} star
                    </span>
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  </div>
                  <span className="text-gray-500">
                    {formatInteger(bucket.count)} (
                    {bucket.percentage.toFixed(0)}%)
                  </span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-2 bg-gbp-blue-500 rounded-full"
                    style={{ width: `${bucket.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900">
          Comparison dashboard
        </h2>
        <ComparisonTable
          metrics={metricsForComparison}
          yourLabel={yourBusiness.place_name}
          competitorLabel={selectedName}
        />
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">
            Latest reviews
          </h2>
          <Button variant="link" className="px-0" asChild>
            <Link to="/reviews">Read more</Link>
          </Button>
        </div>
        {latestReviews.length === 0 ? (
          <div className="bg-white border border-dashed border-gray-300 rounded-lg p-12 text-center text-gray-500">
            No reviews available for the selected time range.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {latestReviews.map((review) => (
              <CompetitorReviewCard
                key={`${review.author ?? "anonymous"}-${review.parsedDate.toISOString()}`}
                review={review}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default CompetitorDashboard;
