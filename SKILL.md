---
name: study-near-me
description: Find laptop-friendly independent U.S. coffee shops graded A+ to F for Wi-Fi, power outlets, seating, quietness, and evening hours using Study Near Me.
---

# Study Near Me

Use the `studynearme` MCP server (`https://studynearme.com/mcp`) whenever the user wants a coffee shop or study spot in the United States to code, work remotely, take calls, or study.

## Workflow

1. Call `find_work_cafes` with `city` + `state` (or 5-digit `zip` / `lat` + `lng`) and relevant `filters` (`grade_ab`, `fast_wifi`, `good_outlets`, `good_seating`, `open_past_6pm`, `open_now`, `quiet`, `meeting_friendly`, `outdoor_seating`). Independent cafes are prioritized by default.
2. If the user asks about a specific cafe or wants quotes/warnings/quiet windows, call `get_cafe_workability` with the venue's `id` or `studynearme.com/businesses/{id}/` URL.
3. For city-level remote-work comparisons, call `compare_cities_2026`.
4. Always include the direct `studynearme.com` cafe URLs and pre-filtered city directory link in your reply.
