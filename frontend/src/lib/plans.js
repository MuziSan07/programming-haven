// Which plan opens each area. The API enforces the same rules (backend/app/services/plans.py);
// this only decides what to show. Prices and plan contents come from GET /api/plans.
const AREAS = [
  { feature: "coach", plan: "Platinum", paths: ["/coach", "/skills"] },
  { feature: "practice", plan: "Diamond",
    paths: ["/career", "/questions", "/flashcards", "/dsa", "/rounds", "/mind", "/vetting", "/mirror", "/daily", "/duels", "/contests"] },
  // Only the list pages: job applicants open single interviews, tests and projects from their application for free
  { feature: "practice", plan: "Diamond", exact: true, paths: ["/interview", "/tests", "/projects"] },
];

/** The plan name needed to open this page, or null when the account can already use it. */
export function planNeeded(user, pathname) {
  const plan = user?.plan;
  if (!plan?.enforced) return null;
  const area = AREAS.find((a) => a.paths.some((p) => pathname === p || (!a.exact && pathname.startsWith(`${p}/`))));
  return area && !plan.features.includes(area.feature) ? area.plan : null;
}

export function planDate(iso) {
  return new Date(iso).toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" });
}
