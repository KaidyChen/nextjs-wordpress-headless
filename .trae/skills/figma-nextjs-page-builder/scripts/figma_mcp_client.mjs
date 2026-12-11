#!/usr/bin/env node
/**
 * Figma Local MCP Client
 * 
 * 调用本机 Figma Desktop 暴露的 MCP 服务（默认 http://127.0.0.1:3845/mcp）。
 * 在 Figma Desktop 打开设计稿后运行。
 * 
 * 用法（PowerShell）：
 *   $env:FIGMA_TOOL='get_design_context'
 *   $env:FIGMA_ARGS='{"nodeId":"1:4887","clientLanguages":"typescript","clientFrameworks":"react,nextjs","excludeScreenshot":true}'
 *   figma_mcp_client.mjs
 * 
 *   $env:FIGMA_TOOL='get_metadata'
 *   $env:FIGMA_ARGS='{"nodeId":"116:22"}'
 *   figma_mcp_client.mjs
 * 
 *   $env:FIGMA_TOOL='get_screenshot'
 *   $env:FIGMA_ARGS='{"nodeId":"116:22"}'
 *   $env:FIGMA_IMAGE_OUT='out.png'
 *   figma_mcp_client.mjs
 * 
 * 批量探测多个节点：
 *   $env:NODES='1:4887,1:4886,1:4912'
 *   node probe_batch.mjs   # 见 SKILL.md 中的 probe 示例
 */

import fs from 'node:fs';

const BASE = process.env.FIGMA_MCP_URL || 'http://127.0.0.1:3845/mcp';
let sessionId = null;
let idc = 1;

async function rpc(method, params, isNotification = false) {
  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json, text/event-stream',
  };
  if (sessionId) headers['Mcp-Session-Id'] = sessionId;

  const body = { jsonrpc: '2.0', method };
  if (!isNotification) body.id = idc++;
  if (params !== undefined) body.params = params;

  let res;
  try {
    res = await fetch(BASE, {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
    });
  } catch (err) {
    console.error(`ERROR: Cannot reach Figma MCP at ${BASE}`);
    console.error('Make sure Figma Desktop is open and the design file is focused.');
    console.error(`Original error: ${err.message}`);
    process.exit(1);
  }

  if (!sessionId) sessionId = res.headers.get('mcp-session-id') || sessionId;

  const text = await res.text();
  const ctype = res.headers.get('content-type') || '';

  if (isNotification) return { status: res.status };

  let json = null;
  if (ctype.includes('text/event-stream')) {
    for (const line of text.split(/\r?\n/)) {
      if (line.startsWith('data:')) {
        const data = line.slice(5).trim();
        if (data) { try { json = JSON.parse(data); } catch {} }
      }
    }
  } else {
    try { json = JSON.parse(text); } catch {}
  }
  return { status: res.status, headers: Object.fromEntries(res.headers), json, raw: json ? undefined : text };
}

async function main() {
  // 初始化 MCP 会话
  const init = await rpc('initialize', {
    protocolVersion: '2025-06-18',
    capabilities: {},
    clientInfo: { name: 'figma-mcp-client', version: '1.0.0' },
  });
  console.log(`INIT ${init.status} session=${sessionId}`);
  await rpc('notifications/initialized', undefined, true);

  // 列出可用工具（首次运行时）
  const tools = await rpc('tools/list', {});
  const list = tools.json?.result?.tools || [];
  console.log(`TOOLS ${list.length}`);

  const toolName = process.env.FIGMA_TOOL;
  if (!toolName) {
    console.log('No FIGMA_TOOL specified. Set FIGMA_TOOL=get_design_context|get_metadata|get_screenshot');
    process.exit(0);
  }

  const tool = list.find(t => t.name === toolName);
  if (!tool) {
    console.error(`Unknown tool: ${toolName}. Available: ${list.map(t => t.name).join(', ')}`);
    process.exit(1);
  }

  // 解析参数
  let args = {};
  if (process.env.FIGMA_ARGS) {
    try {
      args = JSON.parse(process.env.FIGMA_ARGS);
    } catch (e) {
      console.error(`Invalid FIGMA_ARGS JSON: ${e.message}`);
      process.exit(1);
    }
  }

  // 执行工具调用
  const out = await rpc('tools/call', { name: toolName, arguments: args });
  console.log(`CALL_STATUS ${out.status}`);

  const content = out.json?.result?.content || [];
  for (const c of content) {
    if (c.type === 'text') {
      console.log('TEXT_START');
      console.log(c.text);
      console.log('TEXT_END');
    } else if (c.type === 'image') {
      const outPath = process.env.FIGMA_IMAGE_OUT || 'figma_image.png';
      fs.writeFileSync(outPath, Buffer.from(c.data, 'base64'));
      console.log(`IMAGE_SAVED ${outPath} mime=${c.mimeType} bytes=${(c.data || '').length}`);
    } else {
      console.log(`OTHER ${JSON.stringify(c).slice(0, 300)}`);
    }
  }
}

main().catch(err => {
  console.error(`FATAL: ${err.message}`);
  process.exit(1);
});
