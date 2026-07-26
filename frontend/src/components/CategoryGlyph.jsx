import React from "react";

const paths = {
  Phones: (
    <rect x="7" y="2" width="10" height="20" rx="2" />
  ),
  Laptops: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="1" />
      <path d="M1 19h22l-2 2H3z" />
    </>
  ),
  Audio: (
    <>
      <circle cx="6" cy="16" r="3" />
      <circle cx="18" cy="16" r="3" />
      <path d="M6 16V8a6 6 0 0 1 12 0v8" />
    </>
  ),
  Wearables: (
    <>
      <rect x="7" y="7" width="10" height="10" rx="2" />
      <path d="M9 3h6M9 21h6" />
    </>
  ),
  Tablets: (
    <rect x="4" y="2" width="16" height="20" rx="2" />
  ),
  Accessories: (
    <>
      <rect x="2" y="9" width="14" height="6" rx="1" />
      <path d="M16 11h3a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-3" />
    </>
  ),
};

export default function CategoryGlyph({ category }) {
  return (
    <svg
      className="ticket-glyph"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[category] || paths.Accessories}
    </svg>
  );
}
