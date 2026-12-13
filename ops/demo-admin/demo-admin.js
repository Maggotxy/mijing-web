#!/usr/bin/env node
/**
 * 小觅法务 · 预约线索看板（只读）
 *
 * 读 ~/mjvia/demo-data/leads.jsonl，提供：
 *   GET /                看板页面（demo-admin.html）
 *   GET /api/data?q=&limit=   统计数据 + 记录列表
 *   GET /api/export.csv       导出 CSV（带 BOM，Excel 直接打开）
 *
 * 只监听 127.0.0.1，公网必须经 nginx 的 Basic Auth 才能访问。
 * 环境变量：
 *   ADMIN_PORT   默认 3106
 *   DEMO_DATA_FILE  与收集端同一个文件
 */

'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const HOST = '127.0.0.1';
const PORT = Number(process.env.ADMIN_PORT || 3106);
const DATA_FILE = process.env.DEMO_DATA_FILE || '/home/sivita/mjvia/demo-data/leads.jsonl';
const HTML_FILE = path.join(__dirname, 'demo-admin.html');

// ---- JSONL 读取缓存（按 mtime 失效） ----
let cache = { mtime: 0, rows: [] };

function loadRows() {
  let st;
  try {
    st = fs.statSync(DATA_FILE);
  } catch {
    return [];
  }
  if (st.mtimeMs === cache.mtime) return cache.rows;

  let text = '';
  try {
    text = fs.readFileSync(DATA_FILE, 'utf8');
  } catch {
    return [];
  }
  const rows = [];
  for (const line of text.split('\n')) {
    const t = line.trim();
    if (!t) continue;
    try {
      const r = JSON.parse(t);
      if (r && r.received_at) rows.push(r);
    } catch {
      /* 跳过坏行，不影响整体 */
    }
  }
  rows.sort((a, b) => (a.received_at < b.received_at ? 1 : -1));
  cache = { mtime: st.mtimeMs, rows };
  return rows;
}

// 北京时间日期字符串
function cnDate(d) {
  const t = new Date(new Date(d).getTime() + 8 * 3600 * 1000);
  return t.toISOString().slice(0, 10);
}

function buildStats(rows) {
  const today = cnDate(new Date());
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = cnDate(new Date(Date.now() - i * 86400000));
    days.push({ date: d, count: 0 });
  }
  const idx = new Map(days.map((d, i) => [d.date, i]));

  let todayCount = 0;
  let week = 0;
  for (const r of rows) {
    const d = cnDate(r.received_at);
    if (d === today) todayCount += 1;
    if (idx.has(d)) {
      days[idx.get(d)].count += 1;
      week += 1;
    }
  }
  return {
    total: rows.length,
    today: todayCount,
    last7: week,
    lastAt: rows.length ? rows[0].received_at : null,
    byDay: days,
  };
}

function filterRows(rows, q) {
  if (!q) return rows;
  const k = q.toLowerCase();
  return rows.filter((r) =>
    [r.name, r.company, r.phone, r.email, r.note, r.industry, r.scale, (r.focus || []).join(' ')]
      .join(' ')
      .toLowerCase()
      .includes(k),
  );
}

function sendJson(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
    'X-Robots-Tag': 'noindex, nofollow',
  });
  res.end(body);
}

function csvCell(v) {
  const s = String(v == null ? '' : v).replace(/\r?\n/g, ' ');
  return /[",]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

function sendCsv(res, rows) {
  const head = ['提交时间', '姓名', '公司', '手机', '邮箱', '规模', '行业', '关注项', '期望时间', '备注', '来源页'];
  const lines = [head.join(',')];
  for (const r of rows) {
    lines.push(
      [
        r.received_at,
        r.name,
        r.company,
        r.phone,
        r.email,
        r.scale,
        r.industry,
        (r.focus || []).join('、'),
        r.slot,
        r.note,
        (r.source && (r.source.utmSource || r.source.path)) || '',
      ]
        .map(csvCell)
        .join(','),
    );
  }
  const body = '\uFEFF' + lines.join('\r\n') + '\r\n';
  const stamp = cnDate(new Date()).replace(/-/g, '');
  res.writeHead(200, {
    'Content-Type': 'text/csv; charset=utf-8',
    'Content-Disposition': `attachment; filename="mjvia-demo-leads-${stamp}.csv"`,
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
    'X-Robots-Tag': 'noindex, nofollow',
  });
  res.end(body);
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const p = url.pathname;

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return sendJson(res, 405, { ok: false, error: 'method not allowed' });
  }

  if (p === '/' || p === '/index.html') {
    try {
      const html = fs.readFileSync(HTML_FILE, 'utf8');
      res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8',
        'Content-Length': Buffer.byteLength(html),
        'Cache-Control': 'no-store',
        'X-Robots-Tag': 'noindex, nofollow',
      });
      return res.end(html);
    } catch (e) {
      return sendJson(res, 500, { ok: false, error: '看板页面缺失: ' + e.message });
    }
  }

  if (p === '/api/data') {
    const rows = loadRows();
    const q = (url.searchParams.get('q') || '').trim();
    const limit = Math.min(Number(url.searchParams.get('limit') || 300) || 300, 2000);
    const items = filterRows(rows, q).slice(0, limit);
    return sendJson(res, 200, { stats: buildStats(rows), items, filtered: Boolean(q) });
  }

  if (p === '/api/export.csv') {
    const rows = loadRows();
    const q = (url.searchParams.get('q') || '').trim();
    return sendCsv(res, filterRows(rows, q));
  }

  if (p === '/healthz') return sendJson(res, 200, { ok: true, total: loadRows().length });

  return sendJson(res, 404, { ok: false, error: 'not found' });
});

server.listen(PORT, HOST, () => {
  console.log(`[admin] listening on http://${HOST}:${PORT}`);
  console.log(`[admin] data file: ${DATA_FILE}`);
  console.log(`[admin] html: ${HTML_FILE}`);
});
