function BrandMark() {
  return (
    <a className="brand" href="/" aria-label="GoldMate home">
      <span className="brand-icon" aria-hidden="true">
        <svg viewBox="0 0 32 32" fill="none">
          <path
            d="M7.3 12.4 16 7l8.7 5.4L16 17.8l-8.7-5.4Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M7.3 17.2 16 22.6l8.7-5.4M7.3 12.4v7.2L16 25l8.7-5.4v-7.2"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span>goldmate</span>
    </a>
  );
}

export default BrandMark;
