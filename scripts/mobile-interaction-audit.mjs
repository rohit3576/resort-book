const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function createCdp(url) {
  const target = await fetch(`http://127.0.0.1:9333/json/new?${encodeURIComponent(url)}`, {
    method: "PUT"
  }).then((response) => response.json());
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.onopen = resolve;
    ws.onerror = reject;
  });
  let id = 0;
  const pending = new Map();
  const events = [];
  ws.onmessage = (event) => {
    const message = JSON.parse(event.data);
    if (message.method) events.push(message);
    if (!message.id || !pending.has(message.id)) return;
    const { resolve, reject } = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) reject(new Error(JSON.stringify(message.error)));
    else resolve(message.result);
  };
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const callId = ++id;
      pending.set(callId, { resolve, reject });
      ws.send(JSON.stringify({ id: callId, method, params }));
    });
  return { events, send, ws };
}

const cdp = await createCdp("about:blank");
await cdp.send("Page.enable");
await cdp.send("Runtime.enable");
await cdp.send("Log.enable");
await cdp.send("Emulation.setDeviceMetricsOverride", {
  width: 375,
  height: 667,
  deviceScaleFactor: 2,
  mobile: true
});
await cdp.send("Page.navigate", { url: "http://127.0.0.1:5174/" });
await sleep(1800);

const before = await cdp.send("Runtime.evaluate", {
  returnByValue: true,
  expression: `(() => {
    const els = [...document.querySelectorAll('#home h1, #home h2, #home p, #home a, #home [class*="bottom-"]')];
    const boxes = els.map((el) => {
      const r = el.getBoundingClientRect();
      return { text: (el.innerText || el.ariaLabel || '').replace(/\\s+/g, ' ').slice(0, 80), top: Math.round(r.top), bottom: Math.round(r.bottom), left: Math.round(r.left), right: Math.round(r.right), width: Math.round(r.width), height: Math.round(r.height) };
    });
    const collisions = [];
    for (let i = 0; i < boxes.length; i++) {
      for (let j = i + 1; j < boxes.length; j++) {
        const a = boxes[i], b = boxes[j];
        const overlap = a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
        if (overlap) collisions.push([a.text, b.text]);
      }
    }
    return { boxes, collisions };
  })()`
});

await cdp.send("Runtime.evaluate", {
  expression: `document.querySelector('button[aria-label="Open navigation menu"]').click()`
});
await sleep(600);

const menu = await cdp.send("Runtime.evaluate", {
  returnByValue: true,
  expression: `(() => {
    const close = document.querySelector('button[aria-label="Close navigation menu"]');
    const links = [...document.querySelectorAll('a')].filter((a) => getComputedStyle(a).position !== 'fixed' && a.innerText && a.getBoundingClientRect().top > 80 && a.getBoundingClientRect().top < innerHeight - 40).map((a) => {
      const r = a.getBoundingClientRect();
      return { text: a.innerText, top: Math.round(r.top), height: Math.round(r.height) };
    });
    return { closeVisible: !!close, links };
  })()`
});

await cdp.send("Runtime.evaluate", {
  expression: `document.querySelector('button[aria-label="Close navigation menu"]').click()`
});
await sleep(400);

const after = await cdp.send("Runtime.evaluate", {
  returnByValue: true,
  expression: `!!document.querySelector('button[aria-label="Close navigation menu"]')`
});

const errors = cdp.events
  .filter((event) => event.method === "Runtime.exceptionThrown" || event.method === "Log.entryAdded")
  .map((event) => event.params);

await cdp.send("Browser.close").catch(() => {});

console.log(JSON.stringify({ hero: before.result.value, menu: menu.result.value, menuStillOpenAfterClose: after.result.value, errors }, null, 2));
