# Study Near Me MCP

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-siroccomask-studynearme-mcp-4014f7e8/badge.svg)](https://www.tensorblock.co/mcp/servers/github-siroccomask-studynearme-mcp-4014f7e8)

Model Context Protocol (MCP) server for [Study Near Me](https://studynearme.com/) — find laptop-friendly independent U.S. coffee shops graded **A+ to F** from customer reviews for Wi-Fi, power outlets, seating, laptop policies, acoustics, and evening hours.

Free, read-only, no API key required. Works directly over **Streamable HTTP** (`https://studynearme.com/mcp`) or via the zero-dependency local **stdio bridge** in this repository.

## Quick Setup (Remote Streamable HTTP — Recommended)

### Claude Code
```bash
claude mcp add --transport http studynearme https://studynearme.com/mcp
```

### OpenAI Codex CLI
```bash
codex mcp add studynearme --url https://studynearme.com/mcp
```

### Cursor / Windsurf / Remote MCP JSON
```json
{
  "mcpServers": {
    "studynearme": {
      "url": "https://studynearme.com/mcp"
    }
  }
}
```

## Local Stdio Bridge (Claude Desktop & Stdio-Only Clients)

Requires Node.js 18+ with zero npm dependencies:

```json
{
  "mcpServers": {
    "studynearme": {
      "command": "npx",
      "args": ["-y", "github:siroccomask/studynearme-mcp"]
    }
  }
}
```

## Available Tools

| Tool | Description |
| --- | --- |
| `find_work_cafes` | Search independent U.S. coffee shops by `city` + `state`, 5-digit `zip`, or `lat`/`lng`. Supports `filters`: `grade_ab`, `fast_wifi`, `good_outlets`, `good_seating`, `open_past_6pm`, `open_now`, `quiet`, `meeting_friendly`, `outdoor_seating`. Returns ranked venues + direct Study Near Me links and pre-filtered city directory URLs. |
| `get_cafe_workability` | Fetch the full A+–F workability report for any venue ID or `studynearme.com/businesses/{id}/` URL — signals, heads-up warnings (laptop bans, scarce outlets, no Wi-Fi), quietest work windows, weekly hours, and verified customer review quotes. |
| `compare_cities_2026` | Compare 59 U.S. cities from [The 2026 State of Remote-Work Coffee Shops in America](https://studynearme.com/reports/2026-state-of-remote-work-coffee-shops/) by A/B share, average score, open-past-6-PM share, F rate, laptop bans, or outlet shortages. |

## Example Prompts

- *"Find me an A-grade indie coffee shop in Denver open past 6 PM with good outlets so I can code tonight."*
- *"What are the best laptop-friendly cafes near 78701 with fast Wi-Fi?"*
- *"Check the full Study Near Me report for Sky Tea (Drip Denver) — does it have laptop restrictions or outlet issues?"*
- *"Which major U.S. cities have the highest share of coffee shops open past 6 PM?"*

## Open Data & AI Discovery

- Full directory: https://studynearme.com/
- 2026 Workability Study: https://studynearme.com/reports/2026-state-of-remote-work-coffee-shops/
- 59-city CSV (CC BY 4.0): https://studynearme.com/data/2026-city-workability.csv
- `llms.txt`: https://studynearme.com/llms.txt
