/** Corner flourishes + wax speck for codex project pages (visual + copy). */
export default function BookPageDecor({ variant = "copy" }) {
  return (
    <div className={`book-page__decor book-page__decor--${variant}`} aria-hidden="true">
      <svg className="book-page__corner book-page__corner--tl" viewBox="0 0 48 48" fill="none">
        <path
          d="M 6 38 C 6 16 16 6 38 6 M 10 34 C 10 20 18 12 32 12"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path d="M 8 8 l 4 4 M 38 6 l -3 5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" opacity="0.7" />
      </svg>
      <svg className="book-page__corner book-page__corner--tr" viewBox="0 0 48 48" fill="none">
        <path
          d="M 42 38 C 42 16 32 6 10 6 M 38 34 C 38 20 30 12 16 12"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </svg>
      <svg className="book-page__corner book-page__corner--bl" viewBox="0 0 48 48" fill="none">
        <path
          d="M 6 10 C 6 32 16 42 38 42 M 10 14 C 10 28 18 36 32 36"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </svg>
      <svg className="book-page__corner book-page__corner--br" viewBox="0 0 48 48" fill="none">
        <path
          d="M 42 10 C 42 32 32 42 10 42 M 38 14 C 38 28 30 36 16 36"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </svg>
      {variant === "copy" ? (
        <span className="book-page__wax-dot" />
      ) : (
        <svg className="book-page__star-sigil" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.1" opacity="0.55" />
          <path
            d="M 12 5.5 L 13.5 10 L 18 10.5 L 14.5 13.5 L 15.8 18 L 12 15.2 L 8.2 18 L 9.5 13.5 L 6 10.5 L 10.5 10 Z"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </div>
  );
}