// Multi-family room server tests: isolation between families, host key security, and malformed input safety.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { connect } from 'node:net';
import WebSocket from 'ws';

const PORT = 4543;
let server;
before(async () => {
  server = spawn(process.execPath, [new URL('../server.js', import.meta.url).pathname], {
    env: {
      ...process.env,
      PORT,
      PUBLIC_APP_URL: 'https://samias-party.vercel.app',
      ALLOWED_ORIGIN: 'https://samias-party.vercel.app',
      RATE_LIMIT: '0',
    },
    stdio: ['ignore', 'pipe', 'ignore'],
  });
  await new Promise((r) => server.stdout.once('data', r));
});
after(() => server.kill());

const createRoom = async () => {
  const res = await fetch(`http://localhost:${PORT}/api/rooms`, { method: 'POST' });
  assert.equal(res.status, 201);
  return res.json();
};
const open = async (query = '') => {
  const ws = new WebSocket(`ws://localhost:${PORT}/ws${query}`);
  ws.on('error', () => {});
  await new Promise((r) => ws.once('open', r));
  return ws;
};
const nextOf = (ws, type) => new Promise((r) => {
  const onMsg = (d) => {
    const m = JSON.parse(d);
    if (m.t === type) { ws.off('message', onMsg); r(m); }
  };
  ws.on('message', onMsg);
});
const raw = (text) => new Promise((r) => {
  const s = connect(PORT, 'localhost', () => s.write(text));
  let out = '';
  s.on('data', (d) => { out += d; });
  s.on('close', () => r(out));
  s.on('error', () => r(out));
});

test('room creation returns a 4-letter code, hostKey, and public join URL', async () => {
  const room = await createRoom();
  assert.match(room.code, /^[A-Z]{4}$/);
  assert.ok(room.hostKey.length >= 10);
  assert.equal(room.joinUrl, `https://samias-party.vercel.app/join/${room.code}`);

  const check = await fetch(`http://localhost:${PORT}/api/rooms/${room.code}`);
  assert.equal(check.status, 200);
  const info = await check.json();
  assert.equal(info.exists, true);
  assert.equal(info.code, room.code);

  const missing = await fetch(`http://localhost:${PORT}/api/rooms/ZZZZ`);
  assert.equal(missing.status, 404);
});

test('the big screen needs its room hostKey, and unknown rooms close with 4004', async () => {
  const room = await createRoom();
  for (const query of [`?room=${room.code}&role=host`, `?room=${room.code}&role=host&key=wrong`, `?room=${room.code}&role=host&key=`]) {
    const ws = await open(query);
    let messages = 0;
    ws.on('message', () => messages++);
    assert.equal(await new Promise((r) => ws.once('close', r)), 4003);
    assert.equal(messages, 0);
  }
  const missingWs = await open('?room=ZZZZ');
  assert.equal(await new Promise((r) => missingWs.once('close', r)), 4004);
});

test('the QR code uses the public Vercel app URL with the room code', async () => {
  const room = await createRoom();
  const ws = new WebSocket(`ws://localhost:${PORT}/ws?room=${room.code}&role=host&key=${room.hostKey}`);
  const { view } = await nextOf(ws, 'view');
  assert.equal(view.roomCode, room.code);
  assert.equal(view.links.online.url, `https://samias-party.vercel.app/join/${room.code}`);
  assert.equal(view.links.wifi, null);
  ws.close();
});

test('two families in separate rooms are completely isolated', async () => {
  const roomA = await createRoom();
  const roomB = await createRoom();
  assert.notEqual(roomA.code, roomB.code);

  const hostA = new WebSocket(`ws://localhost:${PORT}/ws?room=${roomA.code}&role=host&key=${roomA.hostKey}`);
  const hostB = new WebSocket(`ws://localhost:${PORT}/ws?room=${roomB.code}&role=host&key=${roomB.hostKey}`);
  await Promise.all([nextOf(hostA, 'view'), nextOf(hostB, 'view')]);

  const phoneA = await open(`?room=${roomA.code}`);
  const phoneB = await open(`?room=${roomB.code}`);
  phoneA.send(JSON.stringify({ t: 'join', name: 'Queena' }));
  phoneB.send(JSON.stringify({ t: 'join', name: 'Gracie' }));

  const [viewA, viewB] = await Promise.all([nextOf(hostA, 'view'), nextOf(hostB, 'view')]);
  assert.deepEqual(viewA.view.players.map((p) => p.name), ['Queena']);
  assert.deepEqual(viewB.view.players.map((p) => p.name), ['Gracie']);

  // Same name is allowed in a different family's room!
  const phoneB2 = await open(`?room=${roomB.code}`);
  phoneB2.send(JSON.stringify({ t: 'join', name: 'Queena' }));
  const welcomeB2 = await nextOf(phoneB2, 'welcome');
  assert.equal(welcomeB2.roomCode, roomB.code);

  hostA.close();
  hostB.close();
  phoneA.close();
  phoneB.close();
  phoneB2.close();
});

test('junk requests, path traversal, and bad messages do not break the server', async () => {
  const room = await createRoom();
  assert.match(await raw('GET // HTTP/1.1\r\nHost: x\r\nConnection: close\r\n\r\n'), /^HTTP\/1\.1 400/);
  await raw('nonsense\r\n\r\n');
  for (const path of ['/../server.js', '/%2e%2e/server.js', '/.env', '/node_modules/ws/package.json', '/%']) {
    assert.match(await raw(`GET ${path} HTTP/1.1\r\nHost: x\r\nConnection: close\r\n\r\n`), /^HTTP\/1\.1 404/, path);
  }
  const ws = await open(`?room=${room.code}`);
  for (const junk of ['{', 'null', '[]', '7', '{"t":"join","name":{"toString":1,"valueOf":1}}', '{"t":"hello","token":{}}', '{"t":"control","do":"start","game":"race"}']) {
    ws.send(junk);
  }
  ws.send(JSON.stringify({ t: 'join', name: 'Valia' }));
  await nextOf(ws, 'welcome');
  const homeRes = await fetch(`http://localhost:${PORT}/`);
  assert.equal(homeRes.status, 200);
  const health = await (await fetch(`http://localhost:${PORT}/health`)).json();
  assert.equal(health.ok, true);
  assert.ok(health.rooms >= 1);
  ws.close();
});

test('phones can reconnect to their room using their saved token and cannot self-promote admin', async () => {
  const room = await createRoom();
  const ws1 = await open(`?room=${room.code}`);
  ws1.send(JSON.stringify({ t: 'join', name: 'Joe' }));
  const { token } = await nextOf(ws1, 'welcome');
  ws1.close();

  const ws2 = await open(`?room=${room.code}`);
  ws2.send(JSON.stringify({ t: 'hello', token }));
  const { view } = await nextOf(ws2, 'view');
  assert.equal(view.me.name, 'Joe');
  assert.equal(view.me.captain, true);

  const ws3 = await open(`?room=${room.code}`);
  const got = [];
  ws3.on('message', (d) => got.push(JSON.parse(d)));
  ws3.send(JSON.stringify({ t: 'join', name: 'Sneaky' }));
  ws3.send(JSON.stringify({ t: 'admin', name: 'Sneaky' }));
  await new Promise((r) => setTimeout(r, 250));
  assert.ok(got.some((m) => m.t === 'view'));
  assert.equal(got.filter((m) => m.t === 'view').at(-1).view.me.captain, false);

  ws2.close();
  ws3.close();
});
