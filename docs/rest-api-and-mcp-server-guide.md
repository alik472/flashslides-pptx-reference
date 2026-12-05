# FlashSlides REST API & Streamable HTTP MCP Server Guide

Generate editable PowerPoint (`.pptx`), PDF, and Word (`.docx`) presentations directly from application code or AI coding assistants (Claude Code, Claude Desktop, Cursor, Windsurf).

- **Official Developer Docs:** [https://flashslides.com/developers](https://flashslides.com/developers)
- **REST Base URL:** `https://flashslides.com/api/v1`
- **Remote MCP Endpoint (Streamable HTTP):** `https://flashslides.com/mcp`
- **Pricing & Credits:** 1 free generation per day (up to 5 slides); additional slides use non-expiring credits ([Pricing](https://flashslides.com/pricing)).

---

## 1. Authentication & Rate Limits

Create an API key in FlashSlides **Settings → API Keys** (`https://flashslides.com/dashboard/settings#api-keys`). Keys use the `fs_live_` prefix and are passed as a Bearer token:

```http
Authorization: Bearer fs_live_your_key_here
```

- **Rate limit:** 60 requests / minute shared across REST API and MCP calls.
- **Rate-limit headers:** `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset`.
- **Automatic refunds:** If a generation fails before completion, any credits charged for that request are automatically refunded.

---

## 2. REST API Endpoints

### Check account & free daily allowance
```bash
curl https://flashslides.com/api/v1/me \
  -H "Authorization: Bearer $FLASHSLIDES_API_KEY"
```

### Create a presentation (topic, web URL, or YouTube URL)
Returns `202 Accepted` immediately while generation runs asynchronously (typically 20–90 seconds).

```bash
# From a topic prompt
curl -X POST https://flashslides.com/api/v1/presentations \
  -H "Authorization: Bearer $FLASHSLIDES_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "topic": "Q3 SaaS Product Roadmap and Infrastructure Priorities",
    "slidesCount": 10,
    "visibility": "private"
  }'

# From a public YouTube video URL
curl -X POST https://flashslides.com/api/v1/presentations \
  -H "Authorization: Bearer $FLASHSLIDES_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://www.youtube.com/watch?v=VIDEO_ID",
    "slidesCount": 8,
    "visibility": "private"
  }'
```

| Field | Type | Constraints | Description |
|---|---|---|---|
| `topic` | string | 2–10,000 chars | Topic prompt or source notes (`text` also accepted) |
| `url` | string | Public `http(s)` URL | Web article or YouTube URL (takes precedence over `topic`) |
| `slidesCount` | integer | 1–50 (default `5`) | Number of slides to generate |
| `visibility` | string | `public` \| `private` | Defaults to `public`; set `private` for internal decks |

### Poll status & retrieve slide JSON
```bash
curl https://flashslides.com/api/v1/presentations/<slug> \
  -H "Authorization: Bearer $FLASHSLIDES_API_KEY"
```
Poll until `presentation.status === "completed"` (or `"failed"`).

### Export editable `.pptx`, `.pdf`, or `.docx`
```bash
curl -o presentation.pptx \
  https://flashslides.com/api/v1/presentations/<slug>/export/pptx \
  -H "Authorization: Bearer $FLASHSLIDES_API_KEY"
```

### List & delete presentations
```bash
# List your presentations (newest first)
curl "https://flashslides.com/api/v1/presentations?page=1&per_page=20" \
  -H "Authorization: Bearer $FLASHSLIDES_API_KEY"

# Permanently delete a presentation
curl -X DELETE https://flashslides.com/api/v1/presentations/<slug> \
  -H "Authorization: Bearer $FLASHSLIDES_API_KEY"
```

---

## 3. Error Codes

| HTTP Status | Error Code(s) | Meaning |
|---|---|---|
| `400` | `invalid_request`, `invalid_json`, `invalid_format`, `extraction_failed` | Invalid parameter or unreadable source URL/video |
| `401` | `unauthorized`, `invalid_api_key` | Missing, invalid, or revoked Bearer token |
| `403` | `insufficient_credits` | Credit balance too low for requested slide count |
| `404` | `not_found` | Presentation slug does not exist on your account |
| `409` | `not_ready`, `generation_failed` | Export attempted before completion or generation failed |
| `429` | `rate_limited`, `export_busy` | Rate limit or export queue saturated — check `Retry-After` |

---

## 4. Streamable HTTP MCP Server Setup

Connect AI assistants directly to `https://flashslides.com/mcp` using the same `fs_live_` key.

### Claude Code
```bash
claude mcp add --transport http flashslides https://flashslides.com/mcp \
  --header "Authorization: Bearer fs_live_your_key_here"
```

### Cursor (`~/.cursor/mcp.json` or `.cursor/mcp.json`)
```json
{
  "mcpServers": {
    "flashslides": {
      "url": "https://flashslides.com/mcp",
      "headers": {
        "Authorization": "Bearer fs_live_your_key_here"
      }
    }
  }
}
```

### Claude Desktop (`claude_desktop_config.json`)
```json
{
  "mcpServers": {
    "flashslides": {
      "command": "npx",
      "args": [
        "-y",
        "mcp-remote",
        "https://flashslides.com/mcp",
        "--header",
        "Authorization:${FLASHSLIDES_AUTH}"
      ],
      "env": {
        "FLASHSLIDES_AUTH": "Bearer fs_live_your_key_here"
      }
    }
  }
}
```

### Available MCP Tools
| MCP Tool | Purpose |
|---|---|
| `get_account` | Check remaining credit balance and daily free generation status |
| `create_presentation` | Start deck generation from `topic` or `url` (YouTube/web), with `slides_count` and `visibility` |
| `get_presentation` | Check generation status and fetch slide titles, bullets, and image URLs |
| `list_presentations` | List your existing presentations with pagination |
| `export_presentation` | Generate a 1-hour signed download URL for `pptx`, `pdf`, or `docx` |

---

## 5. Minimal Node.js Automation Example

```javascript
const API_KEY = process.env.FLASHSLIDES_API_KEY;
const BASE = "https://flashslides.com/api/v1";
const headers = { Authorization: `Bearer ${API_KEY}`, "Content-Type": "application/json" };

async function buildDeckFromYouTube(youtubeUrl, slidesCount = 8) {
  const createRes = await fetch(`${BASE}/presentations`, {
    method: "POST",
    headers,
    body: JSON.stringify({ url: youtubeUrl, slidesCount, visibility: "private" }),
  });
  const { presentation } = await createRes.json();

  // Poll until completed
  while (true) {
    await new Promise((r) => setTimeout(r, 4000));
    const statusRes = await fetch(`${BASE}/presentations/${presentation.slug}`, { headers });
    const data = await statusRes.json();
    if (data.presentation.status === "completed") break;
    if (data.presentation.status === "failed") throw new Error(data.presentation.error);
  }

  return `${BASE}/presentations/${presentation.slug}/export/pptx`;
}
```
