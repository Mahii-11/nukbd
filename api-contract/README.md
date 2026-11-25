# NUK Website – API Contract (JSON)

Single source of truth for the **frontend ⇄ backend** data shape. Every JSON file here is a *real sample response*
generated from the data the React app renders today (`src/data/*.js`), so the field names, nesting and types are exactly what the UI reads.

## How it is organised

```
api-contract/
├── index.json                 page → route → endpoint → component files → frontend source (machine-readable map)
├── README.md                  this file
├── _reference/
│   └── rich-content-blocks.md every block type / flag used by the program & network detail pages
├── 00_shared-layout/          rendered on EVERY page (top bar, header/nav, footer, "Get Involved" strip)
├── 01_home/                   one folder per PAGE (numbered in site order)
│   ├── hero-slider.json       one file per COMPONENT on that page
│   ├── welcome-director.json
│   └── ...
└── ...
```

**Rule:** page folder → component file. One file = one React component's data = one key of the page response.

## Suggested API shape

- `GET /api/v1/layout` → `{ siteSettings, topBar, header, footer, getInvolvedCta }`.
- `GET /api/v1/pages/{page}` → an object with one key per component file, e.g. home → `{ hero, welcomeDirector, welcomeStory, impact, programs, news }`.
  Key names are in `index.json → pages[].components`. (If you prefer one endpoint per component, the files map 1:1.)
- Paginated lists (`?page=1`) return the list file plus the `pagination.json` shape `{ currentPage, totalPages }`.
- Form submits: `POST /api/v1/contact-messages`, `POST /api/v1/donations` – request body keys are the `fields[].name` values in `contact-form.json` / `donation-form.json`.

## Conventions

- **Keys are camelCase.** Do not rename them – the frontend will read them exactly as written here.
- **Images** are plain absolute URL strings (samples use picsum placeholders).
- **Links** (`to`) are internal routes (`/donate`) or `"#"` when the target page does not exist yet. External URLs are allowed.
- **Dates** are display strings exactly as shown (`"22 February 2026"`). Notice `dateText` is free text, not always a date.
- **Text is plain** (no HTML). Some fields carry lightweight markers, see below.
- Omit optional keys instead of sending empty strings.
- Original spelling/typos in content (e.g. "Proramme", "0rganized") are kept on purpose – they are the live site's copy.

### Inline text markers (store and return as-is; the frontend renders them)

| Marker | Meaning |
|---|---|
| `**text**` | bold |
| `~~text~~` | italic |
| `__text__` | bold + italic + underline |
| `==text==` | bold + underline |
| `^^text^^` | superscript |
| `\n` | line break |
| `|||` | (only inside `media` block paragraphs) where the photo is inserted |

Fields that may contain markers: article `excerpt`, previous-programs `paragraphs`, all text in detail-page `content-blocks.json`.

## Differences from the current frontend data

These are the only places the contract is *not* a byte-for-byte copy of `src/data`. The frontend will be updated to match when it is wired to the API.

1. **Tuples → named objects.** `donate.bank`, `notices.items`, `footer.columns` were positional arrays; they are objects now (`{label,value}`, `{title,dateText,fileUrl}`, typed footer columns).
2. **Layout-only values dropped:** `minHeight`, `badgeTop` (story cards) and the `mt` spacing on story-detail blocks stay in the frontend.
3. **Placeholder "seed" values → full image URLs** in detail-page blocks (`imgs.urls`, `img.url`, `media.url`, `gallery.rows[][].url`).
4. **Truncated text:** the live site cut some titles/excerpts with "…" (e.g. "Tribute to Language Ma..."). The API sends the **full** text; the frontend truncates.
5. **Home lists reuse real records:** home "News" = first 4 articles of `/all-articles`; home "NUK Programs" = first 5 of the programs list (same `id`/`slug`).
6. **Renames:** photo gallery `tabs` → `categories`; `paras` → `paragraphs`; article `text` → `excerpt`; brochure `image` → `coverImage`; `side/icon` → `badgeSide/badgeIcon`; `serif` → `useSerifFont`; video `name` → `fileName`, `h` → `height`.
7. **New fields** the UI needs once buttons really work (currently hard-coded `"#"`): brochure `fileUrl`, video `videoUrl`, notice `fileUrl`, social link `url`, slide `link`; article `id`/`slug`. "Donate" buttons now point to `/donate`.
8. **Forms became schemas** (`fields[]` with `name/type/required`) so request bodies are unambiguous.

## Not covered yet (no page / no data in the frontend)

Article detail page, Executive Director message page, "Global Annual Reports", Volunteers, Career, SWRRLG detail, Search – their links are `"#"`.
The admin/CMS side (image upload, ordering of lists) is up to the backend dev.

## Page ⇄ endpoint ⇄ file map

| # | Folder | Frontend route | Endpoint | Component files |
|---|---|---|---|---|
| 00 | `00_shared-layout` | every page | `GET /api/v1/layout` | `site-settings.json`, `top-bar.json`, `header.json`, `footer.json`, `get-involved-cta.json` |
| 01 | `01_home` | `/` | `GET /api/v1/pages/home` | `hero-slider.json`, `welcome-director.json`, `welcome-story.json`, `impact-stats.json`, `programs-section.json`, `news-section.json` |
| 02 | `02_our-story` | `/parent/our-story` | `GET /api/v1/pages/our-story` | `page-banner.json`, `story-cards.json` |
| 03 | `03_network` | `/parent/network` | `GET /api/v1/pages/network` | `page-banner.json`, `story-cards.json` |
| 04 | `04_nuk-programs` | `/parent/nuk-programs` | `GET /api/v1/pages/nuk-programs?page=1` | `page-banner.json`, `program-list.json`, `pagination.json` |
| 05 | `05_previous-programs` | `/child/previous-programs` | `GET /api/v1/pages/previous-programs?page=1` | `page-banner.json`, `program-list.json`, `pagination.json` |
| 06 | `06_get-involved` | `/parent/get-involved` | `GET /api/v1/pages/get-involved` | `page-banner.json`, `sections.json`, `contact-form.json` |
| 07 | `07_research-publications` | `/parent/research-publications` | `GET /api/v1/pages/research-publications` | `page-banner.json`, `cards.json` |
| 08 | `08_all-articles` | `/all-articles` | `GET /api/v1/articles?page=1` | `page-banner.json`, `article-list.json`, `pagination.json` |
| 09 | `09_brochures` | `/brochure` | `GET /api/v1/brochures?page=1` | `page-banner.json`, `brochure-list.json`, `pagination.json` |
| 10 | `10_photo-gallery` | `/show-photo-gallery` | `GET /api/v1/photo-gallery` | `page-banner.json`, `gallery.json` |
| 11 | `11_video-gallery` | `/show-video-gallery` | `GET /api/v1/video-gallery` | `page-banner.json`, `video-list.json` |
| 12 | `12_donate` | `/donate` | `GET /api/v1/pages/donate` | `page-banner.json`, `intro.json`, `bank-details.json`, `donation-form.json` |
| 13 | `13_notice` | `/notice` | `GET /api/v1/notices` | `notice-list.json` |
| 14 | `14_story-nuk-background` | `/story/nuk-background` | `GET /api/v1/pages/story-nuk-background` | `page-banner.json`, `story-content.json`, `related-links.json` |
| 15 | `15_story-vision-mission` | `/story/vision-mission` | `GET /api/v1/pages/story-vision-mission` | `page-banner.json`, `story-content.json`, `related-links.json` |
| 16 | `16_story-legal-status` | `/story/legal-status` | `GET /api/v1/pages/story-legal-status` | `page-banner.json`, `story-content.json`, `related-links.json` |
| 17 | `17_story-leadership-structure` | `/story/leadership-structure` | `GET /api/v1/pages/story-leadership-structure` | `page-banner.json`, `story-content.json`, `related-links.json` |
| 18 | `18_network-detail_bgwpa` | `/network/bangladesh-garment-workers-protection-alliance-bgwpa` | `GET /api/v1/network/bgwpa` | `page-banner.json`, `detail-header.json`, `content-blocks.json`, `pager.json` |
| 19 | `19_network-detail_scib` | `/network/social-compliance-initiative-bangladesh-scib` | `GET /api/v1/network/scib` | `page-banner.json`, `detail-header.json`, `content-blocks.json`, `pager.json` |
| 20 | `20_program-detail_kishoreganj-eye-hospital-keh` | `/nuk-programs/kishoreganj-eye-hospital-keh` | `GET /api/v1/programs/kishoreganj-eye-hospital-keh` | `page-banner.json`, `detail-header.json`, `content-blocks.json`, `pager.json` |
| 21 | `21_program-detail_egarosindur-community-hospital` | `/nuk-programs/egarosindur-community-hospital` | `GET /api/v1/programs/egarosindur-community-hospital` | `page-banner.json`, `detail-header.json`, `content-blocks.json`, `pager.json` |
| 22 | `22_program-detail_nari-uddug-kendra-eye-hospital` | `/nuk-programs/nari-uddug-kendra-eye-hospital` | `GET /api/v1/programs/nari-uddug-kendra-eye-hospital` | `page-banner.json`, `detail-header.json`, `content-blocks.json`, `pager.json` |
| 23 | `23_program-detail_womens-cancer-control-program` | `/nuk-programs/womens-cancer-control-program` | `GET /api/v1/programs/womens-cancer-control-program` | `page-banner.json`, `detail-header.json`, `content-blocks.json`, `pager.json` |
| 24 | `24_program-detail_rural-womens-economic-empowerment-program` | `/nuk-programs/rural-womens-economic-empowerment-program` | `GET /api/v1/programs/rural-womens-economic-empowerment-program` | `page-banner.json`, `detail-header.json`, `content-blocks.json`, `pager.json` |
| 25 | `25_program-detail_garment-factory-and-workers-support-program` | `/nuk-programs/garment-factory-and-workers-support-program` | `GET /api/v1/programs/garment-factory-and-workers-support-program` | `page-banner.json`, `detail-header.json`, `content-blocks.json`, `pager.json` |
| 26 | `26_program-detail_social-justice-counselling-and-legal-aid-program` | `/nuk-programs/social-justice-counselling-and-legal-aid-program` | `GET /api/v1/programs/social-justice-counselling-and-legal-aid-program` | `page-banner.json`, `detail-header.json`, `content-blocks.json`, `pager.json` |
| 27 | `27_program-detail_adolescent-right-support-programme-arsp` | `/nuk-programs/adolescent-right-support-programme-arsp` | `GET /api/v1/programs/adolescent-right-support-programme-arsp` | `page-banner.json`, `detail-header.json`, `content-blocks.json`, `pager.json` |
| 28 | `28_program-detail_sports-and-physical-activities-for-womens-empowerment` | `/nuk-programs/sports-and-physical-activities-for-womens-empowerment` | `GET /api/v1/programs/sports-and-physical-activities-for-womens-empowerment` | `page-banner.json`, `detail-header.json`, `content-blocks.json`, `pager.json` |
| 29 | `29_program-detail_self-defense-karate-training-for-girls-and-young-women` | `/nuk-programs/self-defense-karate-training-for-girls-and-young-women` | `GET /api/v1/programs/self-defense-karate-training-for-girls-and-young-women` | `page-banner.json`, `detail-header.json`, `content-blocks.json`, `pager.json` |
| 30 | `30_program-detail_bicycles-for-girls-empowerment` | `/nuk-programs/bicycles-for-girls-empowerment` | `GET /api/v1/programs/bicycles-for-girls-empowerment` | `page-banner.json`, `detail-header.json`, `content-blocks.json`, `pager.json` |

`index.json` additionally lists, for every component file, the **frontend component** and the **`src/data` source** it came from.
