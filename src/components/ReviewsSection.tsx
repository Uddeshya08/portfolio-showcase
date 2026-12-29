const reviews = [
  { name: "segun292", text: "Amazing amazing amazing! Great working with him and look forward to continue this partnership." },
  { name: "omarfeliz", text: "Wonderful job! Thank you!" },
  { name: "jacqueline333", text: "Pleasant Young Men. Very Satisfy. Will Hire again." },
  { name: "nkhay12", text: "Good at listening to requirements and changes needed. Thank you and would hire again!" },
];

export default function ReviewsSection() {
  return (
    <section id="reviews" className="client-notes">
      <div className="notes-heading">
        <span className="eyebrow">Client reviews</span>
        <h2>Good work.<br /><em>Better relationships.</em></h2>
      </div>
      <div className="notes-grid">
        {reviews.map((review) => (
          <figure className="client-note" key={review.name}>
            <span className="note-rating" aria-label="5 out of 5 stars">★★★★★</span>
            <blockquote>{review.text}</blockquote>
            <figcaption><strong>{review.name}</strong><span>Fiverr review</span></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
