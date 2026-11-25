# Rich content blocks (program & network detail pages)

Used by `NN_program-detail_*/content-blocks.json` and `NN_network-detail_*/content-blocks.json`.
Shape: `{ "largeText": boolean, "blocks": [ { "t": "<type>", ... } ] }` – the order of `blocks` is the render order. `t` is the block type.
Inline markers (`**bold**`, `\n`, …) are described in the main README. Flags are optional booleans unless noted; omit when false.

Style flags (`font`, `bn`, `black`, `gapTop`, `tight`, `loose`, `pad`, `indent`, `small`, `size`…) are presentation hints chosen per block by the editor;
the backend only has to store and return them unchanged.

Common flags: `font`: `"serif" | "calibri"` (default: site font) · `bn`: Bengali text · `black`: black text instead of plum.

| `t` | Purpose | Fields |
|---|---|---|
| `h` | Heading | `text` · `size`: `"xl"\|"lg"` · `small` · `center` · `italic` · `indent` · `gapTop` · `tight` · common |
| `p` | Paragraph (rich text) | `text` · `center` · `gapTop` · `loose` · `tight` · `pad` (left padding) · common |
| `ul` | Bullet / numbered list | `items`: rich-text **string** *or* `{ "b": "bold line", "sub": ["…"] }` · `decimal` · `square` · `compact` · common |
| `ol` | Numbered list with body | `items`: `[{ "b": "title", "text"?: "…", "sub"?: ["…"] }]` · `font` |
| `c` | Centered heading | `text` · `sans` · `size`: `"lg"` · `font` |
| `cap` | Small caption under an image | `text` · `bold` · `dark` · `center` |
| `img` | Single full-width photo | `url` · `h` (px) · `w` (css width, optional) |
| `imgs` | Row of photos | `urls`: string[] · `widths`: number[] (flex ratio per photo) · `h` (px) · `gapPx` |
| `media` | Paragraph(s) with a floating photo | `url` · `w`,`h` (px) · `paras`: string[] (`|||` marks where the photo sits inside a paragraph) · `right` · `big` · common |
| `gallery` | Captioned photo grid | `rows`: `[[{ "url", "cap" }]]` · `flex`: number[][] (width ratios, same shape as `rows`) · `h` (px) |
| `grid` | Free-form table (merged cells) | see below |
| `table` | 2-column bordered table | `caption` · `head`: string[] · `rows`: string[][] |
| `stdtable` | Blue 2-column table | `head`: string[] · `rows`: `[[left, right]]` (`\n` = new paragraph in cell) |
| `casetable` | Monthly case table | `rows`: `[[sl, month, noOfCases, solved, ongoing]]` · `total`: `[solved, ongoing]` · `font` |
| `rule` | Horizontal line | – |
| `gap` | Vertical space | `small` (12px instead of 30px) |

## `grid` block

```jsonc
{
  "t": "grid",
  "headBg": "#cdbfdb",                      // header row background
  "bandBg": "#...",                         // background of "band" rows (optional)
  "widths": ["5.8%", "20%"],                // one css width per column
  "align": ["text-center", "text-left"],    // one text-align class per column
  "valign": "mid",                          // optional, default top
  "compact": true, "w": "...", "ml": "...", // optional: narrow table with fixed width / margin-left
  "head": [[ { "t": "Sl" }, { "t": "Place", "cs": 2, "rs": 1 } ]],  // header rows; cs = colSpan, rs = rowSpan
  "rows": [
    ["1", "Name", { "t": "Merged cell", "cs": 2, "bold": true, "bg": "#fff", "i": false }],  // cell = string or object
    { "band": "Section title spanning all columns" }
  ]
}
```

Cell object: `t` (rich text, `\n` = new paragraph), `cs`, `rs`, `bg`, `bold`, `i` (italic).
