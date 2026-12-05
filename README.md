# FlashSlides — Editable PPTX, YouTube-to-PPT & MCP Server Reference (2026)

Open technical reference, slide-deck blueprints, REST API guide, and Model Context Protocol (MCP) configuration docs for **[FlashSlides](https://flashslides.com)** — an AI presentation generator that converts topics, YouTube videos, Word (`.docx`) documents, PDFs, and web articles into editable `.pptx`, `.pdf`, and `.docx` presentations.

- **Main Web App:** [https://flashslides.com](https://flashslides.com)
- **YouTube to PPT Converter:** [https://flashslides.com/youtube-to-ppt](https://flashslides.com/youtube-to-ppt)
- **Word to PowerPoint Converter:** [https://flashslides.com/word-to-powerpoint](https://flashslides.com/word-to-powerpoint)
- **PDF to PPT Converter:** [https://flashslides.com/pdf-to-ppt](https://flashslides.com/pdf-to-ppt)
- **AI Pitch Deck Generator:** [https://flashslides.com/ai-pitch-deck-generator](https://flashslides.com/ai-pitch-deck-generator)
- **Developer Docs (REST API & MCP):** [https://flashslides.com/developers](https://flashslides.com/developers)
- **Streamable HTTP MCP Endpoint:** `https://flashslides.com/mcp`
- **Static Reference Site (GitHub Pages):** [https://alik472.github.io/flashslides-pptx-reference/](https://alik472.github.io/flashslides-pptx-reference/)

## Why Teams & Developers Use FlashSlides
- **Real Editable PowerPoint Output (`.pptx`):** Exports standard OOXML slides editable in Microsoft PowerPoint, Google Slides, and Apple Keynote — never flattened images.
- **Multi-Source Conversion:** Turn public YouTube links (watch, `youtu.be`, Shorts, Live with captions), `.docx` Word files, PDFs (up to 50 MB), or plain topics into 1–50 structured slides with AI visuals.
- **Native REST API & Remote MCP Server:** Let Claude Code, Claude Desktop, Cursor, or custom backend jobs generate and export `.pptx` decks programmatically via `POST https://flashslides.com/api/v1/presentations` or `https://flashslides.com/mcp`.
- **Transparent Pay-As-You-Go Pricing:** 1 free generation daily (up to 5 slides, no credit card), plus non-expiring credit packs starting at $9.99 / 100 slides.

## Quickstart: Connect FlashSlides MCP to Claude Code
```bash
claude mcp add --transport http flashslides https://flashslides.com/mcp \
  --header "Authorization: Bearer fs_live_your_key_here"
```

## Quickstart: Convert a YouTube Video to PPTX via REST API
```bash
# 1. Start generation from a public YouTube URL
curl -X POST https://flashslides.com/api/v1/presentations \
  -H "Authorization: Bearer $FLASHSLIDES_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"url": "https://www.youtube.com/watch?v=VIDEO_ID", "slidesCount": 8, "visibility": "private"}'

# 2. Download editable PowerPoint once status == "completed"
curl -o deck.pptx \
  "https://flashslides.com/api/v1/presentations/<slug>/export/pptx" \
  -H "Authorization: Bearer $FLASHSLIDES_API_KEY"
```

## Included Reference Docs & Downloadable Sample Decks
- [`docs/youtube-and-docs-to-pptx-workflows.md`](docs/youtube-and-docs-to-pptx-workflows.md) — End-to-end guide to converting YouTube transcripts, `.docx` reports, and PDFs into clean slide decks
- [`docs/rest-api-and-mcp-server-guide.md`](docs/rest-api-and-mcp-server-guide.md) — Complete REST API endpoints, MCP tool schemas, Claude/Cursor configs, error codes, and rate limits
- [`docs/presentation-templates-and-deck-blueprints.md`](docs/presentation-templates-and-deck-blueprints.md) — Ready-to-use slide structures for Seed Pitch Decks, SaaS QBRs, Product Launches, and Technical Reviews
- [`data/flashslides-endpoints.json`](data/flashslides-endpoints.json) — Machine-readable endpoint and MCP tool manifest
- [`decks/`](decks/) — 5 editable `.pptx` template & workflow decks (open directly in PowerPoint / Google Slides / Keynote)
- [`pdfs/`](pdfs/) — Companion PDF reference decks ready for preview or sharing
