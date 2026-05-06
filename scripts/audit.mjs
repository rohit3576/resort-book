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
  ws.onmessage = (event) => {
    const message = JSON.parse(event.data);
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

  return { send, ws };
}

const devices = [
  { name: "iPhone SE", width: 375, height: 667, scale: 2 },
  { name: "Small mobile", width: 360, height: 740, scale: 3 },
  { name: "iPhone 14", width: 390, height: 844, scale: 3 },
  { name: "Samsung S23", width: 412, height: 915, scale: 2.625 },
  { name: "Tablet", width: 768, height: 1024, scale: 2 },
  { name: "Desktop", width: 1440, height: 950, scale: 1 }
];

const cdp = await createCdp("about:blank");
await cdp.send("Page.enable");
await cdp.send("Runtime.enable");
await cdp.send("Log.enable");

const results = [];

for (const device of devices) {
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: device.width,
    height: device.height,
    deviceScaleFactor: device.scale,
    mobile: device.width < 800
  });
  await cdp.send("Page.navigate", { url: "http://127.0.0.1:5174/" });
  await sleep(3600);

  const result = await cdp.send("Runtime.evaluate", {
    returnByValue: true,
    expression: `(() => {
      const overflowEls = [...document.querySelectorAll('body *')]
        .filter((el) => el.scrollWidth > el.clientWidth + 2)
        .slice(0, 10)
        .map((el) => ({
          tag: el.tagName,
          className: typeof el.className === 'string' ? el.className.slice(0, 140) : '',
          text: (el.innerText || '').replace(/\\s+/g, ' ').slice(0, 100),
          scrollWidth: el.scrollWidth,
          clientWidth: el.clientWidth
        }));
      const nav = document.querySelector('nav')?.getBoundingClientRect();
      const headings = [...document.querySelectorAll('h1,h2,h3')]
        .slice(0, 12)
        .map((el) => ({
          text: (el.innerText || '').replace(/\\s+/g, ' ').slice(0, 80),
          width: Math.round(el.getBoundingClientRect().width),
          height: Math.round(el.getBoundingClientRect().height),
          fontSize: getComputedStyle(el).fontSize
        }));
      const buttons = [...document.querySelectorAll('a,button,input,textarea')]
        .filter((el) => {
          const rect = el.getBoundingClientRect();
          return rect.width > 0 && rect.height > 0;
        })
        .map((el) => {
          const rect = el.getBoundingClientRect();
          return {
            tag: el.tagName,
            text: (el.innerText || el.placeholder || el.ariaLabel || '').replace(/\\s+/g, ' ').slice(0, 60),
            width: Math.round(rect.width),
            height: Math.round(rect.height)
          };
        });
      const tooSmallTargets = buttons.filter((item) => item.width < 40 || item.height < 40);
      const imgs = [...document.images].map((img) => ({
        alt: img.alt,
        loading: img.loading || '',
        complete: img.complete,
        naturalWidth: img.naturalWidth,
        renderedWidth: Math.round(img.getBoundingClientRect().width)
      }));
      const navEntry = performance.getEntriesByType('navigation')[0];
      return {
        viewport: [innerWidth, innerHeight],
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
        bodyHeight: document.documentElement.scrollHeight,
        nav: nav && { width: Math.round(nav.width), height: Math.round(nav.height), top: Math.round(nav.top) },
        overflowEls,
        headings,
        tooSmallTargets: tooSmallTargets.slice(0, 8),
        imageSummary: {
          count: imgs.length,
          lazy: imgs.filter((img) => img.loading === 'lazy').length,
          eager: imgs.filter((img) => img.loading !== 'lazy').length,
          broken: imgs.filter((img) => img.complete && img.naturalWidth === 0).length
        },
        timings: {
          domContentLoadedMs: Math.round(navEntry.domContentLoadedEventEnd - navEntry.startTime),
          loadMs: Math.round(navEntry.loadEventEnd - navEntry.startTime)
        },
        seo: {
          title: document.title,
          description: document.querySelector('meta[name="description"]')?.content || '',
          h1Count: document.querySelectorAll('h1').length,
          canonical: document.querySelector('link[rel="canonical"]')?.href || ''
        }
      };
    })()`
  });

  results.push({ device: device.name, ...result.result.value });
}

await cdp.send("Browser.close").catch(() => {});
console.log(JSON.stringify(results, null, 2));
