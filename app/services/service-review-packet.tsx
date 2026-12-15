import data from './service-review-content.json';

type CareReview = {
  title: string;
  setup: string;
  fields: string[];
  review: string;
  question: string;
  answer: string;
  nextReview: string;
  closeout: string;
  nextQuestion: { question: string; answer: string };
};

const reviews: Readonly<Partial<Record<string, CareReview>>> = data;

export function ServiceReviewPacket({ slug, className }: { slug: string; className?: string }) {
  const review = reviews[slug];
  if (!review) return null;

  return (
    <section id="review-packet" className={className} aria-labelledby="review-packet-title">
      <div className="care-review-packet">
        <header className="care-review-setup">
          <p className="care-review-label">First assignment</p>
          <h2 id="review-packet-title">{review.title}</h2>
          <p>{review.setup}</p>
        </header>
        <div className="care-review-grid">
          <div className="care-review-checklist">
            <h3>What to record</h3>
            <ul>
              {review.fields.map((field) => <li key={field}>{field}</li>)}
            </ul>
          </div>
          <div className="care-review-reviewer">
            <h3>How to review the handoff</h3>
            <p>{review.review}</p>
            <p data-care-next-review="">{review.nextReview}</p>
            <p data-redo-review="">{review.closeout}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServiceReviewQuestion({ slug }: { slug: string }) {
  const review = reviews[slug];
  if (!review) return null;

  return (
    <>
      <details data-service-review-question="">
        <summary>{review.question}</summary>
        <p>{review.answer}</p>
      </details>
      <details data-care-next-question="">
        <summary>{review.nextQuestion.question}</summary>
        <p>{review.nextQuestion.answer}</p>
      </details>
    </>
  );
}
