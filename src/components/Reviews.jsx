import "./Reviews.css";

function Reviews() {
  const reviews = [
    {
      name: "John E. Baker",
      text: "Very clean process. I selected my payment method, copied address and got verified.",
    },
    {
      name: "Jennifer Carroll",
      text: "Support replied quickly and the dashboard is straightforward. Looks professional.",
    },
    {
      name: "Samuel Kingston",
      text: "Smooth onboarding and simple instructions. I like the plan layout and UI.",
    },
    {
      name: "Grace E.",
      text: "Easy to use. The copy button works perfectly and the steps are clear.",
    },
    {
      name: "Terry A. Mattson",
      text: "Good experience overall. The site feels like a real fintech product.",
    },
    {
      name: "Myra D. King",
      text: "Everything is well arranged. Would love more payment options.",
    },
  ];

  return (
    <section className="reviews-section">
      <h2>Trusted by thousands</h2>

      <div className="rating-summary">
        <div>
          <h1>4.8 / 5</h1>
          <p>Average rating from 38,000+ reviews</p>
        </div>

        <div className="stats">
          <span>120,000+ users</span>
          <span>• Fast manual verification</span>
          <span>• 24/7 support</span>
        </div>
      </div>

      <div className="reviews-grid">
        {reviews.map((review, index) => (
          <div key={index} className="review-card">
            <div className="review-top">
              <div className="avatar"></div>
              <div className="stars">★★★★★</div>
            </div>

            <p className="review-text">“{review.text}”</p>

            <div className="review-footer">
              <span className="name">— {review.name}</span>
              <span className="verified">Verified</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Reviews;