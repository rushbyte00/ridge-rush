import { spawn } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const CHROME = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
].find((p) => existsSync(p));

if (!CHROME) throw new Error("Chrome or Edge not found");

const URL = process.argv[2] ?? "http://localhost:5173/";
const OUT = path.resolve("docs", "screenshots");
const PORT = 9333;
mkdirSync(OUT, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const chrome = spawn(
  CHROME,
  [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--mute-audio",
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${path.join(process.env.TEMP, "ridge-shot-profile")}`,
    "--window-size=1440,900",
    URL,
  ],
  { stdio: "ignore" },
);

let ws;
try {
  let target;
  for (let i = 0; i < 40 && !target; i++) {
    await sleep(500);
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
      target = list.find((t) => t.type === "page" && t.url.includes("localhost"));
    } catch {
      /* not ready yet */
    }
  }
  if (!target) throw new Error("no chrome page target");

  ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => {
    ws.onopen = res;
    ws.onerror = rej;
  });

  let id = 0;
  const pending = new Map();
  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id && pending.has(msg.id)) {
      pending.get(msg.id)(msg.result ?? {});
      pending.delete(msg.id);
    }
  };
  const send = (method, params = {}) =>
    new Promise((res) => {
      const mid = ++id;
      pending.set(mid, res);
      ws.send(JSON.stringify({ id: mid, method, params }));
    });

  const key = (type, code, windowsVirtualKeyCode, keyName) =>
    send("Input.dispatchKeyEvent", {
      type,
      code,
      key: keyName,
      windowsVirtualKeyCode,
      nativeVirtualKeyCode: windowsVirtualKeyCode,
    });

  const shot = async (name) => {
    const { data } = await send("Page.captureScreenshot", { format: "png" });
    writeFileSync(path.join(OUT, name), Buffer.from(data, "base64"));
    console.log("wrote", name);
  };

  await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await sleep(3500);
  await shot("menu.png");

  await key("keyDown", "ArrowRight", 39, "ArrowRight");
  await sleep(700);
  await key("keyDown", "ArrowUp", 38, "ArrowUp");
  await sleep(2600);
  await key("keyUp", "ArrowUp", 38, "ArrowUp");
  await sleep(2200);
  await shot("gameplay.png");

  await key("keyUp", "ArrowRight", 39, "ArrowRight");
  await key("keyDown", "Escape", 27, "Escape");
  await key("keyUp", "Escape", 27, "Escape");
  await sleep(900);
  await shot("pause.png");
} finally {
  try {
    ws?.close();
  } catch {
    /* ignore */
  }
  chrome.kill();
}
