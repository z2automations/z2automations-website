import { createFileRoute, redirect } from "@tanstack/react-router";

/** Stable link used in the GHL "VSL Qualifier" email and text. Shows the demo call until the walk-through video is recorded. */
export const Route = createFileRoute("/walkthrough")({
  beforeLoad: () => {
    throw redirect({ to: "/watch-demo", statusCode: 307 });
  },
});
