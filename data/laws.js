/**
 * DriveLegal — State Laws Data Source
 *
 * Paste your JSON array here as the value of window.DL_LAWS
 * Set to null to use the built-in fallback data in index.html
 *
 * Schema for each entry:
 * {
 *   "id": "unique_id",
 *   "title": "Law name",
 *   "section": "Sec 183 MVA 2019",
 *   "category": "speed" | "alcohol" | "safety" | "documents" | "roads" | "environment",
 *   "icon": "🚦",
 *   "iconBg": "#fee2e2",
 *   "fine": "₹1,000 – ₹2,000",
 *   "states": "all" | ["Delhi", "Maharashtra"],
 *   "summary": "Short description.",
 *   "details": { "Label": "Value" },
 *   "extra": "Expanded detail text."
 * }
 */
window.DL_LAWS = null;
