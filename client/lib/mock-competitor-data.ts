import type { ReviewEntity } from "@/lib/review-analytics";

export const yourBusinessEntity: ReviewEntity = {
  place_name: "A&R Techno Solutions",
  place_id: "your-business",
  reviews: [
    {
      rating: 5,
      date: "2 days ago",
      response_by_owner: "yes",
      author: "Priya K.",
      review_text:
        "Incredible service from start to finish. The team is proactive and professional.",
    },
    {
      rating: 4,
      date: "5 days ago",
      response_by_owner: "no",
      author: "Daniel T.",
      review_text:
        "Good experience overall though scheduling took a bit longer than expected.",
    },
    {
      rating: 5,
      date: "1 week ago",
      response_by_owner: "yes",
      author: "Kimberly W.",
      review_text:
        "Fast responses and thoughtful support across all of our campaigns.",
    },
    {
      rating: 3,
      date: "2 weeks ago",
      response_by_owner: "yes",
      author: "Marco R.",
      review_text:
        "Solid results but onboarding could be smoother for new teammates.",
    },
    {
      rating: 4,
      date: "3 weeks ago",
      response_by_owner: "no",
      author: "Shalini P.",
      review_text:
        "Helpful insights into customer journeys and review follow-ups.",
    },
    {
      rating: 5,
      date: "1 month ago",
      response_by_owner: "yes",
      author: "Ethan L.",
      review_text:
        "We saw a clear uplift in review volume within just a few weeks.",
    },
    {
      rating: 2,
      date: "5 weeks ago",
      response_by_owner: "no",
      author: "Laura M.",
      review_text:
        "Support was slow for a configuration change we urgently needed.",
    },
    {
      rating: 4,
      date: "2 months ago",
      response_by_owner: "yes",
      author: "Harvey S.",
      review_text: "Automation templates are flexible and easy to deploy.",
    },
    {
      rating: 5,
      date: "3 months ago",
      response_by_owner: "yes",
      author: "Geeta B.",
      review_text:
        "Love the analytics dashboards. They keep the team aligned weekly.",
    },
    {
      rating: 4,
      date: "4 months ago",
      response_by_owner: "yes",
      author: "Nathan C.",
      review_text: "Customer support is responsive and knowledgeable.",
    },
    {
      rating: 5,
      date: "5 months ago",
      response_by_owner: "yes",
      author: "Avery P.",
      review_text: "Features keep getting better every quarter—great momentum!",
    },
    {
      rating: 4,
      date: "6 months ago",
      response_by_owner: "yes",
      author: "Gordon F.",
      review_text:
        "Onboarding materials made it easy for our franchise partners.",
    },
  ],
};

export const competitorCatalog: Record<string, ReviewEntity> = {
  "bright-smile-001": {
    place_name: "Bright Smile Dental",
    place_id: "bright-smile-001",
    reviews: [
      {
        rating: 5,
        date: "1 day ago",
        response_by_owner: "yes",
        author: "Amy C.",
        review_text: "Super friendly staff and spotless clinic.",
      },
      {
        rating: 4,
        date: "4 days ago",
        response_by_owner: "yes",
        author: "Leo M.",
        review_text: "Great hygienists though parking is limited downtown.",
      },
      {
        rating: 5,
        date: "1 week ago",
        response_by_owner: "yes",
        author: "Vanessa J.",
        review_text: "The whitening treatment exceeded expectations!",
      },
      {
        rating: 3,
        date: "2 weeks ago",
        response_by_owner: "no",
        author: "Brian O.",
        review_text: "Waiting area was crowded during my visit.",
      },
      {
        rating: 4,
        date: "3 weeks ago",
        response_by_owner: "yes",
        author: "Sasha V.",
        review_text:
          "Kids loved the play area which makes visits easier for us.",
      },
      {
        rating: 5,
        date: "1 month ago",
        response_by_owner: "yes",
        author: "Nora T.",
        review_text: "Dentists explained every step, really reassuring.",
      },
      {
        rating: 4,
        date: "5 weeks ago",
        response_by_owner: "no",
        author: "Chris L.",
        review_text: "Cleanings are thorough but booking slots fill fast.",
      },
      {
        rating: 5,
        date: "2 months ago",
        response_by_owner: "yes",
        author: "Irene P.",
        review_text: "Emergency appointment handled smoothly after hours.",
      },
      {
        rating: 5,
        date: "3 months ago",
        response_by_owner: "yes",
        author: "Oscar W.",
        review_text: "Our family trusts them completely for dental care.",
      },
      {
        rating: 4,
        date: "4 months ago",
        response_by_owner: "yes",
        author: "Ming Z.",
        review_text: "Billing is transparent with insurance explained clearly.",
      },
      {
        rating: 5,
        date: "5 months ago",
        response_by_owner: "yes",
        author: "Gianna R.",
        review_text: "State-of-the-art equipment makes procedures painless.",
      },
      {
        rating: 4,
        date: "6 months ago",
        response_by_owner: "yes",
        author: "Fiona K.",
        review_text: "Weekend appointments are available which we appreciate.",
      },
    ],
  },
  "city-health-009": {
    place_name: "City Health Clinic",
    place_id: "city-health-009",
    reviews: [
      {
        rating: 4,
        date: "2 days ago",
        response_by_owner: "no",
        author: "Andre P.",
        review_text: "Doctors are attentive but check-in took some time.",
      },
      {
        rating: 3,
        date: "6 days ago",
        response_by_owner: "no",
        author: "Melissa H.",
        review_text:
          "Follow-up instructions could be clearer for first-time patients.",
      },
      {
        rating: 5,
        date: "1 week ago",
        response_by_owner: "yes",
        author: "Riya S.",
        review_text:
          "Loved the telehealth option before the in-person appointment.",
      },
      {
        rating: 2,
        date: "2 weeks ago",
        response_by_owner: "no",
        author: "George L.",
        review_text: "Phone support took multiple attempts during off hours.",
      },
      {
        rating: 4,
        date: "3 weeks ago",
        response_by_owner: "yes",
        author: "Helena Y.",
        review_text: "Nurses were caring and put everyone at ease.",
      },
      {
        rating: 5,
        date: "1 month ago",
        response_by_owner: "yes",
        author: "Omar C.",
        review_text: "Lab results were delivered quickly and securely.",
      },
      {
        rating: 3,
        date: "5 weeks ago",
        response_by_owner: "no",
        author: "Isabella F.",
        review_text: "Parking validation should be easier to claim.",
      },
      {
        rating: 4,
        date: "2 months ago",
        response_by_owner: "yes",
        author: "Trent B.",
        review_text:
          "Plenty of specialists under one roof—which is convenient.",
      },
      {
        rating: 5,
        date: "3 months ago",
        response_by_owner: "yes",
        author: "Jia L.",
        review_text: "They coordinated seamlessly with our insurance.",
      },
      {
        rating: 4,
        date: "4 months ago",
        response_by_owner: "yes",
        author: "Samuel D.",
        review_text: "Morning appointments always start on time.",
      },
      {
        rating: 3,
        date: "5 months ago",
        response_by_owner: "no",
        author: "Elena R.",
        review_text: "Waiting room seating is limited during peak hours.",
      },
      {
        rating: 4,
        date: "6 months ago",
        response_by_owner: "yes",
        author: "Victor N.",
        review_text: "Community outreach events make them stand out.",
      },
    ],
  },
  "urban-wellness-204": {
    place_name: "Urban Wellness Spa",
    place_id: "urban-wellness-204",
    reviews: [
      {
        rating: 5,
        date: "3 days ago",
        response_by_owner: "yes",
        author: "Tania R.",
        review_text: "Best massage therapists and calming ambiance.",
      },
      {
        rating: 4,
        date: "1 week ago",
        response_by_owner: "no",
        author: "Noah G.",
        review_text:
          "Loved the facial treatment but wish sessions were longer.",
      },
      {
        rating: 5,
        date: "2 weeks ago",
        response_by_owner: "yes",
        author: "Sophie D.",
        review_text: "Scheduling via the app is effortless and quick.",
      },
      {
        rating: 3,
        date: "3 weeks ago",
        response_by_owner: "no",
        author: "Will J.",
        review_text: "Juice bar was closed during my visit.",
      },
      {
        rating: 5,
        date: "1 month ago",
        response_by_owner: "yes",
        author: "Hannah U.",
        review_text: "Great combo packages for couples.",
      },
      {
        rating: 4,
        date: "5 weeks ago",
        response_by_owner: "no",
        author: "Ian F.",
        review_text: "Locker rooms are tidy but a bit compact.",
      },
      {
        rating: 5,
        date: "2 months ago",
        response_by_owner: "yes",
        author: "Patricia Q.",
        review_text: "Aromatherapy offerings keep getting better",
      },
      {
        rating: 5,
        date: "3 months ago",
        response_by_owner: "yes",
        author: "Ramesh I.",
        review_text: "Gift cards make perfect presents for clients.",
      },
      {
        rating: 4,
        date: "4 months ago",
        response_by_owner: "yes",
        author: "Martha L.",
        review_text: "Extended weekend hours are a huge plus.",
      },
      {
        rating: 4,
        date: "5 months ago",
        response_by_owner: "yes",
        author: "Quincy E.",
        review_text: "Reception team is warm and attentive.",
      },
      {
        rating: 5,
        date: "6 months ago",
        response_by_owner: "yes",
        author: "Xiao P.",
        review_text: "Every session feels tailored to my needs.",
      },
      {
        rating: 3,
        date: "6 months ago",
        response_by_owner: "no",
        author: "Jordan C.",
        review_text: "Wish there were more membership perks.",
      },
    ],
  },
};

export const initialCompetitorIds = ["bright-smile-001", "city-health-009"];
