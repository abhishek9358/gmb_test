import {
  format,
  endOfMonth,
  isAfter,
  isBefore,
  isWithinInterval,
  startOfDay,
  startOfMonth,
  subDays,
  subMonths,
} from "date-fns";

export interface ReviewRecord {
  rating: number;
  date: string;
  response_by_owner: "yes" | "no";
  author?: string;
  review_text?: string;
}

export interface ParsedReviewRecord extends ReviewRecord {
  parsedDate: Date;
}

export interface ReviewEntity {
  place_name: string;
  place_id: string;
  reviews: ReviewRecord[];
}

export interface NormalizedReviewEntity extends Omit<ReviewEntity, "reviews"> {
  reviews: ParsedReviewRecord[];
}

interface MonthlyBucket {
  label: string;
  start: Date;
  end: Date;
}

const UNIT_TO_DAYS: Record<string, number> = {
  day: 1,
  week: 7,
  month: 30,
  year: 365,
};

const sanitizeRelativeString = (value: string) =>
  value
    .toLowerCase()
    .replace(/edited\s+/g, "")
    .trim();

export const relativeStringToDate = (
  value: string,
  referenceDate: Date = new Date(),
) => {
  const normalized = sanitizeRelativeString(value);

  if (normalized === "today") {
    return referenceDate;
  }

  const match = normalized.match(
    /^(an?|\d+)\s+(day|week|month|year)s?\s+ago$/i,
  );

  if (!match) {
    return referenceDate;
  }

  const [, quantityRaw, unitRaw] = match;
  const unit = unitRaw.toLowerCase();
  const quantity =
    quantityRaw === "a" || quantityRaw === "an"
      ? 1
      : Number.parseInt(quantityRaw, 10);

  const days = UNIT_TO_DAYS[unit] ?? 0;
  return startOfDay(subDays(referenceDate, days * quantity));
};

export const normalizeReviewEntity = (
  entity: ReviewEntity,
  referenceDate: Date = new Date(),
): NormalizedReviewEntity => ({
  place_id: entity.place_id,
  place_name: entity.place_name,
  reviews: entity.reviews.map((review) => ({
    ...review,
    parsedDate: relativeStringToDate(review.date, referenceDate),
  })),
});

const buildMonthlyBuckets = (
  months: number,
  referenceDate: Date = new Date(),
): MonthlyBucket[] => {
  const buckets: MonthlyBucket[] = [];
  for (let index = months - 1; index >= 0; index -= 1) {
    const target = subMonths(referenceDate, index);
    const start = startOfMonth(target);
    const end = endOfMonth(target);
    buckets.push({
      label: format(target, "MMM"),
      start,
      end,
    });
  }

  return buckets;
};

export const filterReviewsByMonths = (
  reviews: ParsedReviewRecord[],
  months: number,
  referenceDate: Date = new Date(),
) => {
  const cutoff = startOfDay(subMonths(referenceDate, months));
  return reviews.filter((review) => !isBefore(review.parsedDate, cutoff));
};

export const countReviewsInInterval = (
  reviews: ParsedReviewRecord[],
  start: Date,
  end: Date,
) =>
  reviews.filter((review) =>
    isWithinInterval(review.parsedDate, { start, end }),
  ).length;

export interface RatingBucket {
  rating: number;
  count: number;
  percentage: number;
}

export const buildRatingBuckets = (
  reviews: ParsedReviewRecord[],
): RatingBucket[] => {
  const total = reviews.length || 1;
  return [5, 4, 3, 2, 1].map((rating) => {
    const count = reviews.filter((review) => review.rating === rating).length;
    return {
      rating,
      count,
      percentage: (count / total) * 100,
    };
  });
};

export interface MetricsSummary {
  totalReviews: number;
  averageRating: number;
  responseRate: number;
  monthlyAverage: number;
  trendPercentage: number | null;
  last30DayReviews: number;
  highestRatingCount: number;
  lowestRatingCount: number;
}

export const calculateMetrics = (
  filteredReviews: ParsedReviewRecord[],
  allReviews: ParsedReviewRecord[],
  months: number,
  referenceDate: Date = new Date(),
): MetricsSummary => {
  const totalReviews = filteredReviews.length;
  const averageRating =
    totalReviews === 0
      ? 0
      : filteredReviews.reduce((sum, review) => sum + review.rating, 0) /
        totalReviews;

  const responded = filteredReviews.filter(
    (review) => review.response_by_owner === "yes",
  ).length;
  const responseRate =
    totalReviews === 0 ? 0 : (responded / totalReviews) * 100;

  const monthlyAverage = months === 0 ? 0 : totalReviews / months;

  const rangeStart = startOfDay(subMonths(referenceDate, months));
  const previousRangeEnd = startOfDay(subDays(rangeStart, 1));
  const previousRangeStart = startOfDay(subMonths(rangeStart, months));

  const previousReviews = allReviews.filter((review) =>
    isWithinInterval(review.parsedDate, {
      start: previousRangeStart,
      end: previousRangeEnd,
    }),
  );

  const trendPercentage =
    previousReviews.length === 0
      ? null
      : ((totalReviews - previousReviews.length) / previousReviews.length) *
        100;

  const last30DayCutoff = startOfDay(subDays(referenceDate, 30));
  const last30DayReviews = filteredReviews.filter(
    (review) => !isBefore(review.parsedDate, last30DayCutoff),
  ).length;

  const highestRatingCount = filteredReviews.filter(
    (review) => review.rating === 5,
  ).length;
  const lowestRatingCount = filteredReviews.filter(
    (review) => review.rating === 1,
  ).length;

  return {
    totalReviews,
    averageRating,
    responseRate,
    monthlyAverage,
    trendPercentage,
    last30DayReviews,
    highestRatingCount,
    lowestRatingCount,
  };
};

export const buildMonthlySeries = (
  reviews: ParsedReviewRecord[],
  months: number,
  referenceDate: Date = new Date(),
) => {
  const buckets = buildMonthlyBuckets(months, referenceDate);
  return buckets.map((bucket) => ({
    month: bucket.label,
    reviews: countReviewsInInterval(reviews, bucket.start, bucket.end),
  }));
};

export const buildMultiEntitySeries = (
  entities: NormalizedReviewEntity[],
  months: number,
  referenceDate: Date = new Date(),
) => {
  const buckets = buildMonthlyBuckets(months, referenceDate);

  return buckets.map((bucket) => {
    const entry: Record<string, string | number> = {
      month: bucket.label,
    };

    entities.forEach((entity) => {
      entry[entity.place_name] = countReviewsInInterval(
        entity.reviews,
        bucket.start,
        bucket.end,
      );
    });

    return entry;
  });
};

export const aggregateMetrics = (
  entities: ParsedReviewRecord[],
  months: number,
  referenceDate: Date = new Date(),
) => calculateMetrics(entities, entities, months, referenceDate);
