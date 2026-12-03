# SIB° artwork and portraits

Put image files in this folder. They appear on the site at the next build; the current illustrations stay until each one is replaced.

## Names
`<key>-<shape>.jpg` (or .png / .webp)

| Shape | Use | Minimum size |
|---|---|---|
| `16x9` | Featured stories, article heroes, topic pages, link previews | 2400 × 1350 |
| `4x3` | Standard article cards | 1600 × 1200 |
| `3x4` | Magazine covers (The SIB Review) | 1500 × 2000 |
| `1x1` | Portraits, podcast cover | 1600 × 1600 |

| Key | Example |
|---|---|
| Article id | `spirituality-16x9.jpg`, `grammar-of-power-4x3.jpg` |
| Topic | `topic-healthcare-16x9.jpg` |
| Portrait (first name as shown on the site) | `portrait-mei-1x1.jpg`, `portrait-harman-1x1.jpg`, `portrait-edith-1x1.jpg` |

If a shape is missing, the site crops the nearest one. Keep the subject in the middle 70%.

## Details (optional): credits.json
```json
{
  "spirituality-16x9": { "alt": "What the picture shows, for screen readers", "credit": "Illustration: Name", "finish": "print" },
  "topic-law-16x9": { "alt": "…", "finish": "duotone", "palette": ["ink", "red"] }
}
```
- `finish: "print"` adds paper grain and a halftone texture.
- `finish: "duotone"` turns a photograph into two SIB° colours: `blue`, `acid`, `lilac`, `red`, `paper`, `ink`.
- `focus`: where to crop from, e.g. `"top"` or `"left"` (default: the most interesting area).
