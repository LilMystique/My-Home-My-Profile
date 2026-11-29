// One codebase, two faces. On simonjrnkwabi.com (or with ?site=simon for previews)
// the site presents Simon personally; everywhere else it is Capricon Technologies.
const host = typeof window !== "undefined" ? window.location.hostname : "";
const forced = typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("site") : null;

export const IS_SIMON = forced ? forced === "simon" : /(^|\.)simonjrnkwabi\.com$/.test(host);
