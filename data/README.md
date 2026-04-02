# DriveLegal — Data Files

Drop your JSON data into these files. The app loads them automatically on startup.

---

## 📁 File Structure

```
data/
├── states.json      ← All states/UTs (grid in State Law Lookup)
├── violations.json  ← Challan Calculator violation list
└── laws.json        ← State Law Lookup law cards
```

---

## states.json — Schema

```json
[
  {
    "name": "State full name",   ← Must match exactly what violations/laws use in "states" field
    "abbr": "2-letter code",     ← e.g. "MH", "DL", "TN"
    "flag": "🏙️",               ← Any emoji
    "type": "state" | "ut"      ← "state" = State, "ut" = Union Territory
  }
]
```

---

## violations.json — Schema (Challan Calculator)

```json
[
  {
    "id":         "unique_snake_case_id",
    "name":       "Violation name in English",
    "hindi":      "उल्लंघन हिंदी में",
    "section":    "Sec 183",
    "category":   "documents" | "safety" | "speed" | "alcohol" | "misc",
    "fine1st":    1000,          ← Fine amount in ₹ (number, not string)
    "fineRepeat": 2000,          ← Repeat offence fine in ₹
    "canRepeat":  true | false,  ← Whether repeat fine applies
    "twoWheelerOnly": true       ← Optional: show only for 2-wheelers
  }
]
```

---

## laws.json — Schema (State Law Lookup)

```json
[
  {
    "id":      "unique_id",
    "title":   "Law / Rule name",
    "section": "Sec 183 MVA 2019",
    "category": "speed" | "alcohol" | "safety" | "documents" | "roads" | "environment",
    "icon":    "🚦",            ← Single emoji
    "iconBg":  "#fee2e2",       ← Light hex color for icon background
    "fine":    "₹1,000 – ₹2,000",  ← Display string (shown on card)
    "states":  "all"            ← "all" = applies everywhere
              | ["Delhi", "Maharashtra"],  ← Array = state-specific
    "summary": "One sentence description shown collapsed.",
    "details": {
      "Label 1": "Value 1",    ← Up to 4 key-value pairs shown in grid
      "Label 2": "Value 2"
    },
    "extra":   "Longer explanation shown expanded (optional)."
  }
]
```

### Category → icon color guide (iconBg):
| Category    | Suggested iconBg |
|-------------|-----------------|
| speed       | `#fee2e2`       |
| alcohol     | `#fce7f3`       |
| safety      | `#d1fae5`       |
| documents   | `#ede9fe`       |
| roads       | `#fff7ed`       |
| environment | `#ecfdf5`       |

---

## Tips

- **"states": "all"** → law appears for every state/filter
- **"states": ["Delhi"]** → law only appears when Delhi is selected (or All States)
- State names must **exactly match** the `name` field in `states.json`
- Fine amounts in `violations.json` are **plain numbers** (no ₹ symbol)
- The `"extra"` field in `laws.json` is optional — leave it out or set `""` if not needed
