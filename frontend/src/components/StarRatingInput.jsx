export default function StarRatingInput({ value, onChange, label = 'Rating' }) {
  return (
    <div className="form-field">
      <span className="form-label">{label}</span>
      <div className="star-rating-input" role="group" aria-label={label}>
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            className={`star-rating-input-star ${star <= value ? 'active' : ''}`}
            onClick={() => onChange(star)}
            aria-label={`${star} star${star > 1 ? 's' : ''}`}
          >
            ★
          </button>
        ))}
      </div>
    </div>
  );
}
