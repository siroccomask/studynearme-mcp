#!/usr/bin/env node
// Zero-dependency stdio-to-Streamable-HTTP bridge for the Study Near Me MCP server.
// Connects stdio MCP clients (Claude Desktop, Cursor, etc.) to https://studynearme.com/mcp.

import { createInterface } from 'node:readline';

const ENDPOINT = process.env.STUDYNEARME_MCP_URL || 'https://studynearme.com/mcp';

const rl = createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

function writeMessage(obj) {
  process.stdout.write(`${JSON.stringify(obj)}\n`);
}

let queue = Promise.resolve();

async function forwardLine(line) {
  const trimmed = line.trim();
  if (!trimmed) return;

  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    writeMessage({
      jsonrpc: '2.0',
      id: null,
      error: { code: -32700, message: 'Parse error: invalid JSON on stdin.' },
    });
    return;
  }

  try {
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(parsed),
    });

    if (response.status === 202 || response.status === 204) {
      return;
    }

    const text = await response.text();
    if (!text.trim()) return;

    try {
      writeMessage(JSON.parse(text));
    } catch {
      if (parsed && typeof parsed === 'object' && 'id' in parsed && parsed.id !== undefined) {
        writeMessage({
          jsonrpc: '2.0',
          id: parsed.id,
          error: { code: -32603, message: `Upstream MCP returned non-JSON HTTP ${response.status}.` },
        });
      }
    }
  } catch (err) {
    if (parsed && typeof parsed === 'object' && 'id' in parsed && parsed.id !== undefined) {
      writeMessage({
        jsonrpc: '2.0',
        id: parsed.id,
        error: {
          code: -32603,
          message: `Failed to reach ${ENDPOINT}: ${err instanceof Error ? err.message : String(err)}`,
        },
      });
    }
  }
}

rl.on('line', (line) => {
  queue = queue.then(() => forwardLine(line));
});

rl.on('close', () => {
  queue.finally(() => process.exit(0));
});
