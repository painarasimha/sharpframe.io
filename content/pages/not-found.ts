/** 404, from docs/COPY.md → "## 404". */
export const notFound = {
  meta: {
    title: "Page not found | Sharpframe",
    description:
      "This page doesn't exist. It may have moved. Try the home page, or book a call and tell us what you were looking for.",
  },
  h1: "This page doesn't exist.",
  body: "It may have moved. Try the home page, or book a call and tell us what you were looking for.",
  buttons: [
    { label: "Go to the home page", href: "/" },
    { label: "Book a discovery call", href: "/book" },
  ],
} as const;
