/**
 * DriveLegal — Violations Data Source
 *
 * Paste your JSON array here as the value of window.DL_VIOLATIONS
 * Set to null to use the built-in fallback data in index.html
 *
 * Schema for each entry:
 * {
 *   "id": "unique_snake_case",
 *   "name": "Violation name (English)",
 *   "hindi": "उल्लंघन हिंदी में",
 *   "section": "Sec 183",
 *   "category": "documents" | "safety" | "speed" | "alcohol" | "misc",
 *   "fine1st": 1000,
 *   "fineRepeat": 2000,
 *   "canRepeat": true | false,
 *   "twoWheelerOnly": true          ← optional
 * }
 */
window.DL_VIOLATIONS = null;
