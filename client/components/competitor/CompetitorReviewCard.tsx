import { Star } from "lucide-react";
import { format } from "date-fns";
import type { ParsedReviewRecord } from "@/lib/review-analytics";

interface CompetitorReviewCardProps {
  review: ParsedReviewRecord;
}

const truncate = (value: string, maxLength: number) => {
  if (value.length <= maxLength) {
    return value;
  }

  return `${value.slice(0, maxLength - 1)}…`;
};

export function CompetitorReviewCard({ review }: CompetitorReviewCardProps) {
  const displayText = review.review_text?.trim()
    ? truncate(review.review_text.trim(), 150)
    : "No review text provided";

  return (
    <div className="border border-gray-200 rounded-lg p-4 bg-white">
      <div className="flex items-start justify-between">
        <div>
          <p className="font-semibold text-gray-900">
            {review.author ?? "Anonymous"}
          </p>
          <p className="text-xs text-gray-500">
            {format(review.parsedDate, "MMM d, yyyy")}
          </p>
        </div>
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, index) => (
            <Star
              key={index}
              className={`w-4 h-4 ${
                index < review.rating
                  ? "text-yellow-400 fill-current"
                  : "text-gray-200"
              }`}
            />
          ))}
        </div>
      </div>
      <p className="text-sm text-gray-700 mt-3 leading-relaxed">
        {displayText}
      </p>
      {review.response_by_owner === "yes" ? (
        <p className="mt-2 text-xs font-medium text-green-600">
          Owner responded
        </p>
      ) : null}
    </div>
  );
}
