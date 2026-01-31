var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// .wrangler/tmp/bundle-h0yAM1/checked-fetch.js
function checkURL(request, init) {
  const url = request instanceof URL ? request : new URL(
    (typeof request === "string" ? new Request(request, init) : request).url
  );
  if (url.port && url.port !== "443" && url.protocol === "https:") {
    if (!urls.has(url.toString())) {
      urls.add(url.toString());
      console.warn(
        `WARNING: known issue with \`fetch()\` requests to custom HTTPS ports in published Workers:
 - ${url.toString()} - the custom port will be ignored when the Worker is published using the \`wrangler deploy\` command.
`
      );
    }
  }
}
var urls;
var init_checked_fetch = __esm({
  ".wrangler/tmp/bundle-h0yAM1/checked-fetch.js"() {
    urls = /* @__PURE__ */ new Set();
    __name(checkURL, "checkURL");
    globalThis.fetch = new Proxy(globalThis.fetch, {
      apply(target, thisArg, argArray) {
        const [request, init] = argArray;
        checkURL(request, init);
        return Reflect.apply(target, thisArg, argArray);
      }
    });
  }
});

// wrangler-modules-watch:wrangler:modules-watch
var init_wrangler_modules_watch = __esm({
  "wrangler-modules-watch:wrangler:modules-watch"() {
    init_checked_fetch();
    init_modules_watch_stub();
  }
});

// ../../.npm/_npx/32026684e21afda6/node_modules/wrangler/templates/modules-watch-stub.js
var init_modules_watch_stub = __esm({
  "../../.npm/_npx/32026684e21afda6/node_modules/wrangler/templates/modules-watch-stub.js"() {
    init_wrangler_modules_watch();
  }
});

// src/constants/messages.js
var messages_exports = {};
__export(messages_exports, {
  DORMANT_CHECK_DAYS: () => DORMANT_CHECK_DAYS,
  DORMANT_DAY_MESSAGE_MAP: () => DORMANT_DAY_MESSAGE_MAP,
  DORMANT_USER_MESSAGES: () => DORMANT_USER_MESSAGES,
  RANDOM_RESPONSE_MESSAGES: () => RANDOM_RESPONSE_MESSAGES
});
var DORMANT_USER_MESSAGES, DORMANT_DAY_MESSAGE_MAP, DORMANT_CHECK_DAYS, RANDOM_RESPONSE_MESSAGES;
var init_messages = __esm({
  "src/constants/messages.js"() {
    init_checked_fetch();
    init_modules_watch_stub();
    DORMANT_USER_MESSAGES = {
      // 3日目のメッセージ
      DAY_3: `\u6700\u8FD1\u3042\u3093\u307E\u308A\u3057\u3066\u306A\u3044\u306E\u304B\u306A\uFF1F
  \u305D\u308D\u305D\u308D\u4E00\u767A\u3057\u3088\u3063\u304B\u30FB\u30FB\u2661`,
      // 5日目のメッセージ
      DAY_5: `\u30B5\u30DC\u3063\u3066\u308B\u306E\u304B\u306A\uFF1F\u307E\u3068\u3081\u3066\u3082\u3044\u3044\u304B\u3089\u30AB\u30A6\u30F3\u30C8\u3057\u3066\u307F\u3066\u2661
  \u79C1\u306B\u65E9\u304F\u898B\u305B\u3066\u2661`,
      // 7日目のメッセージ
      DAY_7: `1\u9031\u9593\u6211\u6162\u3067\u304D\u3066\u5049\u3044\u306D\u2661
  \u3054\u8912\u7F8E\u306B\u4ECA\u65E5\u306F\u3057\u3066\u307F\u3088\u3063\u304B\u2661`,
      // 14日目のメッセージ
      DAY_14: `\u30AB\u30A6\u30F3\u30C8\u3057\u306A\u304F\u306A\u3063\u30662\u9031\u9593\u3060\u306D\u30FB\u30FB\u30FB
  \u304A\u59C9\u3055\u3093\u3068\u3082\u3046\u4E00\u56DE\u30AB\u30A6\u30F3\u30C8\u3057\u3066\u307F\u306A\u3044\uFF1F\u2661`,
      // 30日目のメッセージ
      DAY_30: `1\u30F6\u6708\u3082\u6211\u6162\u3067\u304D\u3066\u5049\u3044\u306D\u2661
  \u305D\u308D\u305D\u308D\u304A\u59C9\u3055\u3093\u3068\u4E00\u7DD2\u306B\u30AB\u30A6\u30F3\u30C8\u3057\u3088`
    };
    DORMANT_DAY_MESSAGE_MAP = {
      3: DORMANT_USER_MESSAGES.DAY_3,
      5: DORMANT_USER_MESSAGES.DAY_5,
      7: DORMANT_USER_MESSAGES.DAY_7,
      14: DORMANT_USER_MESSAGES.DAY_14,
      30: DORMANT_USER_MESSAGES.DAY_30
    };
    DORMANT_CHECK_DAYS = [3, 5, 7, 14, 30];
    RANDOM_RESPONSE_MESSAGES = [
      "\u4ECA\u65E5\u3082\u3061\u3083\u3093\u3068\u51FA\u6765\u3066\u3048\u3089\u3044\u306D\u2661",
      "\u3088\u3057\u3088\u3057\u2661\u6C17\u6301\u3061\u826F\u304B\u3063\u305F\u306D\u2661",
      "\u3044\u3063\u3071\u3044\u51FA\u305F\uFF1F\u2661",
      "\u3082\u3063\u3068\u9811\u5F35\u308C\u2661\u9811\u5F35\u308C\u2661",
      "\u3044\u3063\u3071\u3044\u51FA\u305B\u3066\u5049\u3044\u306D\u2661",
      "\u3044\u3063\u3071\u3044\u51FA\u3066\u53EF\u611B\u3044\u2661",
      "\u3082\u3063\u3068\u51FA\u305B\u308B\u3088\u306D\uFF1F",
      "\u4ECA\u65E5\u3082\u9811\u5F35\u3063\u305F\u306D\u2661",
      "\u304A\u75B2\u308C\u69D8\u2661"
    ];
  }
});

// .wrangler/tmp/bundle-h0yAM1/middleware-loader.entry.ts
init_checked_fetch();
init_modules_watch_stub();

// .wrangler/tmp/bundle-h0yAM1/middleware-insertion-facade.js
init_checked_fetch();
init_modules_watch_stub();

// src/index.js
init_checked_fetch();
init_modules_watch_stub();

// src/handlers/webhook.js
init_checked_fetch();
init_modules_watch_stub();
async function handleWebhook(request, env) {
  const signature = request.headers.get("x-line-signature");
  if (!signature) {
    return new Response("\u7F72\u540D\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093", {
      status: 401,
      headers: { "Content-Type": "text/plain;charset=utf-8" }
    });
  }
  const body = await request.text();
  const events = JSON.parse(body).events;
  for (const event of events) {
    if (event.type === "message" && event.message.type === "text") {
      const userId = event.source.userId;
      const messageText = event.message.text;
      const isCountCommand = messageText.toLowerCase() === "count";
      const link = isCountCommand ? null : messageText;
      try {
        await env.DB.prepare(`
          INSERT INTO user_info (userId, count)
          VALUES (?, 1)
          ON CONFLICT (userId) DO UPDATE
          SET count = count + 1
          WHERE userId = ?
        `).bind(userId, userId).run();
        await env.DB.prepare(`
          INSERT INTO link (userId, count, link) 
          VALUES (?, (SELECT count FROM user_info WHERE userId = ?), ?)
        `).bind(userId, userId, link).run();
        const userInfo = await env.DB.prepare(
          "SELECT name, count FROM user_info WHERE userId = ?"
        ).bind(userId).first();
        const { RANDOM_RESPONSE_MESSAGES: RANDOM_RESPONSE_MESSAGES2 } = await Promise.resolve().then(() => (init_messages(), messages_exports));
        const randomComment = RANDOM_RESPONSE_MESSAGES2[Math.floor(Math.random() * RANDOM_RESPONSE_MESSAGES2.length)];
        const replyToken = event.replyToken;
        await fetch("https://api.line.me/v2/bot/message/reply", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${env.LINE_CHANNEL_ACCESS_TOKEN}`
          },
          body: JSON.stringify({
            replyToken,
            messages: [
              {
                type: "text",
                text: `${userInfo.name}\u3055\u3093\u306E\u30AB\u30A6\u30F3\u30C8: ${userInfo.count}`
              },
              {
                type: "text",
                text: randomComment
              }
            ]
          })
        });
      } catch (error) {
        console.error("\u30C7\u30FC\u30BF\u30D9\u30FC\u30B9\u51E6\u7406\u30A8\u30E9\u30FC:", error);
        continue;
      }
    }
  }
  return new Response("OK", { status: 200 });
}
__name(handleWebhook, "handleWebhook");

// src/handlers/callback.js
init_checked_fetch();
init_modules_watch_stub();

// src/utils/session.js
init_checked_fetch();
init_modules_watch_stub();
async function getSession(request) {
  const cookies = request.headers.get("Cookie") || "";
  const sessionCookie = cookies.split(";").find((c) => c.trim().startsWith("session="));
  if (!sessionCookie) return null;
  try {
    return JSON.parse(decodeURIComponent(sessionCookie.split("=")[1]));
  } catch {
    return null;
  }
}
__name(getSession, "getSession");
function createSessionHeaders(session, redirectPath) {
  const headers = new Headers();
  headers.append("Set-Cookie", `session=${JSON.stringify(session)}; Path=/; HttpOnly; Secure; SameSite=Lax`);
  if (redirectPath) {
    headers.append("Location", redirectPath);
  }
  return headers;
}
__name(createSessionHeaders, "createSessionHeaders");

// src/handlers/callback.js
async function handleCallback(request, env) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  if (!code) {
    return new Response("\u8A8D\u8A3C\u30B3\u30FC\u30C9\u304C\u3042\u308A\u307E\u305B\u3093", {
      status: 400,
      headers: { "Content-Type": "text/plain;charset=utf-8" }
    });
  }
  try {
    const tokenResponse = await fetch("https://api.line.me/oauth2/v2.1/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        code,
        redirect_uri: env.LINE_CALLBACK_URL,
        client_id: env.LINE_CHANNEL_ID,
        client_secret: env.LINE_CHANNEL_SECRET
      })
    });
    const tokenData = await tokenResponse.json();
    if (!tokenData.access_token) {
      return new Response("\u30A2\u30AF\u30BB\u30B9\u30C8\u30FC\u30AF\u30F3\u306E\u53D6\u5F97\u306B\u5931\u6557\u3057\u307E\u3057\u305F", {
        status: 500,
        headers: { "Content-Type": "text/plain;charset=utf-8" }
      });
    }
    const profileResponse = await fetch("https://api.line.me/v2/profile", {
      headers: { "Authorization": `Bearer ${tokenData.access_token}` }
    });
    const profile = await profileResponse.json();
    if (!profile.userId) {
      return new Response("\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u306E\u53D6\u5F97\u306B\u5931\u6557\u3057\u307E\u3057\u305F", {
        status: 500,
        headers: { "Content-Type": "text/plain;charset=utf-8" }
      });
    }
    const session = { userId: profile.userId };
    return new Response(null, {
      status: 302,
      headers: createSessionHeaders(session, "/")
    });
  } catch (error) {
    console.error("LINE\u8A8D\u8A3C\u30A8\u30E9\u30FC:", error);
    return new Response("LINE\u8A8D\u8A3C\u51E6\u7406\u4E2D\u306B\u30A8\u30E9\u30FC\u304C\u767A\u751F\u3057\u307E\u3057\u305F", {
      status: 500,
      headers: { "Content-Type": "text/plain;charset=utf-8" }
    });
  }
}
__name(handleCallback, "handleCallback");

// src/handlers/main.js
init_checked_fetch();
init_modules_watch_stub();

// src/templates/nameInput.js
init_checked_fetch();
init_modules_watch_stub();
function createNameInputForm() {
  return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1">
          <title>\u30E6\u30FC\u30B6\u30FC\u540D\u767B\u9332</title>
          <style>
            body {
              font-family: sans-serif;
              max-width: 800px;
              margin: 0 auto;
              padding: 20px;
            }
            form {
              margin-top: 20px;
            }
            input {
              padding: 8px;
              margin-right: 10px;
              width: 300px;
            }
            button {
              padding: 8px 16px;
              background-color: #00b900;
              color: white;
              border: none;
              border-radius: 4px;
              cursor: pointer;
            }
          </style>
        </head>
        <body>
          <h1>\u30E6\u30FC\u30B6\u30FC\u540D\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044</h1>
          <form action="/register-name" method="POST">
            <input type="text" name="name" required placeholder="\u30E6\u30FC\u30B6\u30FC\u540D">
            <button type="submit">\u767B\u9332</button>
          </form>
        </body>
      </html>
    `;
}
__name(createNameInputForm, "createNameInputForm");

// src/templates/main.js
init_checked_fetch();
init_modules_watch_stub();
function createMainPage(userInfo, linkHistory, yearCount, currentYear) {
  return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1">
          <title>Master Count</title>
          <style>
            body {
              font-family: sans-serif;
              max-width: 800px;
              margin: 0 auto;
              padding: 20px;
            }
            .container {
              display: flex;
              flex-direction: column;
              align-items: center;
              gap: 20px;
            }
            .ranking-button {
              display: inline-block;
              padding: 12px 24px;
              background-color: #00b900;
              color: white;
              text-decoration: none;
              border-radius: 8px;
              margin: 20px 0;
              text-align: center;
            }
            .count {
              font-size: 32px;
              font-weight: bold;
              text-align: center;
              margin: 20px 0;
            }
            .count-button {
              width: 200px;
              height: 200px;
              border-radius: 50%;
              background-color: #00b900;
              color: white;
              border: none;
              font-size: 24px;
              cursor: pointer;
              box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
              transition: transform 0.1s;
            }
            .count-button:active {
              transform: scale(0.95);
            }
            form {
              width: 100%;
              display: flex;
              flex-direction: column;
              align-items: center;
              gap: 15px;
              margin-bottom: 40px;
            }
            input {
              width: 90%;
              max-width: 300px;
              padding: 12px;
              border: 2px solid #ddd;
              border-radius: 8px;
              font-size: 16px;
            }
            .history-table {
              width: 100%;
              border-collapse: collapse;
              margin-top: 30px;
              background-color: white;
              box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
              border-radius: 8px;
              overflow: hidden;
            }
            .history-table th,
            .history-table td {
              padding: 12px;
              text-align: left;
              border-bottom: 1px solid #eee;
            }
            .history-table th {
              background-color: #f8f8f8;
              font-weight: bold;
            }
            .history-table tr:last-child td {
              border-bottom: none;
            }
            .link-cell {
              max-width: 300px;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
            }
            .link-cell a {
              color: #00b900;
              text-decoration: none;
            }
            .link-cell a:hover {
              text-decoration: underline;
            }
            @media (max-width: 480px) {
              .count-button {
                width: 160px;
                height: 160px;
                font-size: 20px;
              }
              .history-table th,
              .history-table td {
                padding: 8px;
                font-size: 14px;
              }
            }
          </style>
        </head>
        <body>
          <div class="container">
            <h1>\u3053\u3093\u306B\u3061\u306F\u3001${userInfo.name}\u3055\u3093</h1>
            <div class="count">${currentYear}\u5E74\u30AB\u30A6\u30F3\u30C8: ${yearCount}</div>
            <form action="/increment" method="POST">
              <button type="submit" class="count-button">\u30DE\u30B9\u30BF\u30FC<br>\u30AB\u30A6\u30F3\u30C8</button>
              <input type="text" name="link" placeholder="\u30EA\u30F3\u30AF\u3092\u5165\u529B\uFF08\u4EFB\u610F\uFF09">
            </form>
            
            <div style="display: flex; gap: 10px; flex-wrap: wrap; justify-content: center;">
              <a href="/ranking" class="ranking-button">
                \u{1F451} \u30E9\u30F3\u30AD\u30F3\u30B0\u3092\u898B\u308B
              </a>
              <a href="/adult" class="ranking-button" style="background-color: #ff6b6b;">
                \u{1F51E} Ero-Hub
              </a>
            </div>
  
            <table class="history-table">
              <thead>
                <tr>
                  <th>\u30AB\u30A6\u30F3\u30C8</th>
                  <th>\u30EA\u30F3\u30AF</th>
                  <th>\u65E5\u4ED8</th>
                </tr>
              </thead>
              <tbody>
                ${linkHistory.map((entry) => `
                  <tr>
                    <td>${entry.yearCount}</td>
                    <td class="link-cell">
                      <a href="${entry.link}" target="_blank">${entry.link}</a>
                    </td>
                    <td>${new Date(entry.date).toLocaleString("ja-JP")}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </body>
      </html>
    `;
}
__name(createMainPage, "createMainPage");

// src/utils/timeUtils.js
init_checked_fetch();
init_modules_watch_stub();
function toJST(date) {
  return new Date(date.getTime() + 9 * 60 * 60 * 1e3);
}
__name(toJST, "toJST");
function nowJST() {
  return toJST(/* @__PURE__ */ new Date());
}
__name(nowJST, "nowJST");

// src/handlers/main.js
async function handleMain(request, env) {
  const session = await getSession(request);
  if (!session) {
    const headers = new Headers();
    headers.append("Location", `https://access.line.me/oauth2/v2.1/authorize?response_type=code&client_id=${env.LINE_CHANNEL_ID}&redirect_uri=${env.LINE_CALLBACK_URL}&state=state&scope=profile`);
    return new Response(null, {
      status: 302,
      headers
    });
  }
  try {
    const jstNow = nowJST();
    const currentYear = jstNow.getUTCFullYear();
    const currentYearStart = `${currentYear}-01-01 00:00:00`;
    const userInfo = await env.DB.prepare(
      "SELECT * FROM user_info WHERE userId = ?"
    ).bind(session.userId).first();
    if (!userInfo) {
      return new Response(createNameInputForm(), {
        headers: { "Content-Type": "text/html;charset=utf-8" }
      });
    }
    const yearCount = await env.DB.prepare(`
      SELECT COUNT(*) as count
      FROM link
      WHERE userId = ? AND date >= ?
    `).bind(session.userId, currentYearStart).first();
    const linkHistory = await env.DB.prepare(`
      SELECT count, link, date,
        ROW_NUMBER() OVER (ORDER BY date ASC) as yearCount
      FROM link
      WHERE userId = ? AND link IS NOT NULL AND date >= ?
      ORDER BY date DESC
      LIMIT 50
    `).bind(session.userId, currentYearStart).all();
    return new Response(createMainPage(userInfo, linkHistory.results, yearCount.count, currentYear), {
      headers: { "Content-Type": "text/html;charset=utf-8" }
    });
  } catch (error) {
    console.error("\u30C7\u30FC\u30BF\u30D9\u30FC\u30B9\u30A8\u30E9\u30FC:", error);
    return new Response("\u30C7\u30FC\u30BF\u30D9\u30FC\u30B9\u51E6\u7406\u4E2D\u306B\u30A8\u30E9\u30FC\u304C\u767A\u751F\u3057\u307E\u3057\u305F", {
      status: 500,
      headers: { "Content-Type": "text/plain;charset=utf-8" }
    });
  }
}
__name(handleMain, "handleMain");

// src/handlers/register.js
init_checked_fetch();
init_modules_watch_stub();
async function handleRegister(request, env) {
  const session = await getSession(request);
  if (!session) {
    const headers = new Headers();
    headers.append("Location", "/");
    return new Response(null, {
      status: 302,
      headers
    });
  }
  try {
    const formData = await request.formData();
    const name = formData.get("name");
    if (!name) {
      return new Response("\u30E6\u30FC\u30B6\u30FC\u540D\u304C\u5FC5\u8981\u3067\u3059", {
        status: 400,
        headers: { "Content-Type": "text/plain;charset=utf-8" }
      });
    }
    await env.DB.prepare(
      "INSERT INTO user_info (userId, name, count) VALUES (?, ?, 0)"
    ).bind(session.userId, name).run();
    const headers = new Headers();
    headers.append("Location", "/");
    return new Response(null, {
      status: 302,
      headers
    });
  } catch (error) {
    console.error("\u30E6\u30FC\u30B6\u30FC\u767B\u9332\u30A8\u30E9\u30FC:", error);
    return new Response("\u30E6\u30FC\u30B6\u30FC\u767B\u9332\u4E2D\u306B\u30A8\u30E9\u30FC\u304C\u767A\u751F\u3057\u307E\u3057\u305F", {
      status: 500,
      headers: { "Content-Type": "text/plain;charset=utf-8" }
    });
  }
}
__name(handleRegister, "handleRegister");

// src/handlers/increment.js
init_checked_fetch();
init_modules_watch_stub();
async function handleIncrement(request, env) {
  const session = await getSession(request);
  if (!session) {
    const headers = new Headers();
    headers.append("Location", "/");
    return new Response(null, {
      status: 302,
      headers
    });
  }
  try {
    const formData = await request.formData();
    const link = formData.get("link");
    await env.DB.prepare(`
      INSERT INTO user_info (userId, count)
      VALUES (?, 1)
      ON CONFLICT (userId) DO UPDATE
      SET count = count + 1
      WHERE userId = ?
    `).bind(session.userId, session.userId).run().then(async () => {
      await env.DB.prepare(`
        INSERT INTO link (userId, count, link) 
        VALUES (?, (SELECT count FROM user_info WHERE userId = ?), ?)
      `).bind(session.userId, session.userId, link && link.trim() !== "" ? link : null).run();
    });
    const headers = new Headers();
    headers.append("Location", "/");
    return new Response(null, {
      status: 302,
      headers
    });
  } catch (error) {
    console.error("\u30AB\u30A6\u30F3\u30C8\u30A2\u30C3\u30D7\u30A8\u30E9\u30FC:", error);
    return new Response("\u30AB\u30A6\u30F3\u30C8\u30A2\u30C3\u30D7\u4E2D\u306B\u30A8\u30E9\u30FC\u304C\u767A\u751F\u3057\u307E\u3057\u305F", {
      status: 500,
      headers: { "Content-Type": "text/plain;charset=utf-8" }
    });
  }
}
__name(handleIncrement, "handleIncrement");

// src/handlers/ranking.js
init_checked_fetch();
init_modules_watch_stub();

// src/templates/ranking.js
init_checked_fetch();
init_modules_watch_stub();
function createRankingPage(rankings, timeseriesData, lastYearChampion, lastYearSamePeriodRankings, currentYear, lastYear, lastYearChampionTimeseries) {
  const users = [...new Set(timeseriesData.map((d) => d.name))];
  const scriptContent = `
    // \u30C7\u30FC\u30BF\u306E\u6E96\u5099
    const users = ${JSON.stringify(users)};
    const timeseriesData = ${JSON.stringify(timeseriesData)};
    const lastYearChampionTimeseries = ${JSON.stringify(lastYearChampionTimeseries || [])};
    const lastYearChampion = ${JSON.stringify(lastYearChampion)};
    const currentYear = ${currentYear};
    const lastYear = ${lastYear};

    // \u65E5\u4ED8\u3092JST\u306B\u5909\u63DB\u3059\u308B\u95A2\u6570
    function toJSTDate(dateStr) {
      const date = new Date(dateStr);
      return new Date(date.getTime() + (9 * 60 * 60 * 1000)); // UTC+9
    }

    // 1/1\u304B\u3089\u306E\u65E5\u6570\u3092\u8A08\u7B97\uFF080\u59CB\u307E\u308A\uFF09
    function getDayOfYear(date) {
      const year = date.getUTCFullYear();
      const start = new Date(Date.UTC(year, 0, 1));
      return Math.floor((date - start) / (24 * 60 * 60 * 1000));
    }

    // \u4ECA\u65E5\u306EJST\u65E5\u4ED8\u3092\u53D6\u5F97
    const todayJST = toJSTDate(new Date());
    const todayDayOfYear = getDayOfYear(todayJST);

    // 1/1\u304B\u3089\u4ECA\u65E5\u307E\u3067\u306E\u30E9\u30D9\u30EB\u3092\u751F\u6210
    const labels = [];
    for (let i = 0; i <= todayDayOfYear; i++) {
      const d = new Date(Date.UTC(currentYear, 0, 1 + i));
      labels.push(\`\${d.getUTCMonth() + 1}/\${d.getUTCDate()}\`);
    }

    // \u30E6\u30FC\u30B6\u30FC\u3054\u3068\u306B\u65E5\u5225\u306E\u6700\u5927\u30AB\u30A6\u30F3\u30C8\u3092\u96C6\u8A08
    const userDayData = {};
    users.forEach(user => {
      userDayData[user] = new Array(todayDayOfYear + 1).fill(null);
    });

    timeseriesData.forEach(d => {
      const jstDate = toJSTDate(d.date);
      const dayIndex = getDayOfYear(jstDate);
      if (dayIndex >= 0 && dayIndex <= todayDayOfYear) {
        if (userDayData[d.name][dayIndex] === null || d.yearCount > userDayData[d.name][dayIndex]) {
          userDayData[d.name][dayIndex] = d.yearCount;
        }
      }
    });

    // \u524D\u306E\u5024\u3067\u57CB\u3081\u308B
    users.forEach(user => {
      let lastValue = null;
      for (let i = 0; i <= todayDayOfYear; i++) {
        if (userDayData[user][i] !== null) {
          lastValue = userDayData[user][i];
        } else {
          userDayData[user][i] = lastValue;
        }
      }
    });

    // \u524D\u5E741\u4F4D\u306E\u30C7\u30FC\u30BF\u3092\u51E6\u7406\uFF08\u65E5\u4ED8\u3092\u4ECA\u5E74\u306B\u30DE\u30C3\u30D4\u30F3\u30B0\uFF09
    let lastYearChampionData = null;
    if (lastYearChampionTimeseries.length > 0 && lastYearChampion) {
      lastYearChampionData = new Array(todayDayOfYear + 1).fill(null);
      lastYearChampionTimeseries.forEach(d => {
        const jstDate = toJSTDate(d.date);
        // \u524D\u5E74\u306E\u65E5\u4ED8\u304B\u3089\u65E5\u6570\u3092\u8A08\u7B97\uFF08\u524D\u5E74\u306E1/1\u57FA\u6E96\uFF09
        const lastYearStart = new Date(Date.UTC(lastYear, 0, 1));
        const dayIndex = Math.floor((jstDate - lastYearStart) / (24 * 60 * 60 * 1000));
        if (dayIndex >= 0 && dayIndex <= todayDayOfYear) {
          if (lastYearChampionData[dayIndex] === null || d.yearCount > lastYearChampionData[dayIndex]) {
            lastYearChampionData[dayIndex] = d.yearCount;
          }
        }
      });
      // \u524D\u306E\u5024\u3067\u57CB\u3081\u308B
      let lastValue = null;
      for (let i = 0; i <= todayDayOfYear; i++) {
        if (lastYearChampionData[i] !== null) {
          lastValue = lastYearChampionData[i];
        } else {
          lastYearChampionData[i] = lastValue;
        }
      }
    }

    // \u30AB\u30E9\u30FC\u30D1\u30EC\u30C3\u30C8
    const colors = [
      '#1f77b4', '#ff7f0e', '#2ca02c', '#d62728', '#9467bd',
      '#8c564b', '#e377c2', '#7f7f7f', '#bcbd22', '#17becf'
    ];

    // \u30C7\u30FC\u30BF\u30BB\u30C3\u30C8\u306E\u4F5C\u6210
    const datasets = users.map((user, index) => ({
      label: user,
      data: userDayData[user],
      borderColor: colors[index % colors.length],
      tension: 0.4,
      fill: false,
      pointRadius: 0
    }));

    // \u524D\u5E741\u4F4D\u306E\u30C7\u30FC\u30BF\u30BB\u30C3\u30C8\u3092\u8FFD\u52A0
    if (lastYearChampionData && lastYearChampion) {
      datasets.push({
        label: \`\${lastYear}\u5E74 \${lastYearChampion.name}\`,
        data: lastYearChampionData,
        borderColor: '#888888',
        borderDash: [5, 5],
        tension: 0.4,
        fill: false,
        pointRadius: 0
      });
    }

    // \u30C1\u30E3\u30FC\u30C8\u306E\u4F5C\u6210
    new Chart(document.getElementById('timeChart'), {
      type: 'line',
      data: {
        labels: labels,
        datasets: datasets
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: 'index',
          intersect: false,
        },
        plugins: {
          tooltip: {
            callbacks: {
              title: (context) => {
                return labels[context[0].dataIndex];
              }
            }
          },
          legend: {
            position: 'bottom',
            labels: {
              usePointStyle: true,
              padding: 20
            }
          }
        },
        scales: {
          x: {
            grid: {
              display: false
            }
          },
          y: {
            beginAtZero: true,
            grid: {
              color: '#f0f0f0'
            }
          }
        }
      }
    });
  `;
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>\u30DE\u30B9\u30BF\u30FC\u30E9\u30F3\u30AD\u30F3\u30B0</title>
        <style>
          body {
            font-family: sans-serif;
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
          }
          .container {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 20px;
          }
          .ranking-table {
            width: 100%;
            border-collapse: collapse;
            background-color: white;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
            border-radius: 8px;
            overflow: hidden;
          }
          .ranking-table th,
          .ranking-table td {
            padding: 12px;
            text-align: left;
            border-bottom: 1px solid #eee;
          }
          .ranking-table th {
            background-color: #f8f8f8;
            font-weight: bold;
          }
          .ranking-table tr:last-child td {
            border-bottom: none;
          }
          .rank-1, .rank-2, .rank-3 {
            font-weight: bold;
          }
          .rank-1 {
            background-color: #fff5e6;
          }
          .rank-2 {
            background-color: #f8f8f8;
          }
          .rank-3 {
            background-color: #fff8f3;
          }
          .back-button {
            display: inline-block;
            padding: 10px 20px;
            background-color: #00b900;
            color: white;
            text-decoration: none;
            border-radius: 4px;
            margin-bottom: 20px;
          }
          .user-link {
            color: #00b900;
            text-decoration: none;
          }
          .user-link:hover {
            text-decoration: underline;
          }
          .champion-banner {
            width: 100%;
            padding: 16px 20px;
            background: linear-gradient(135deg, #ffd700 0%, #ffb347 100%);
            border-radius: 8px;
            text-align: center;
            font-size: 18px;
            color: #333;
            box-shadow: 0 2px 8px rgba(255, 215, 0, 0.3);
          }
          .comparison-title {
            margin-top: 40px;
            font-size: 18px;
            color: #666;
          }
          .comparison-table {
            opacity: 0.8;
          }
          @media (max-width: 480px) {
            .ranking-table th,
            .ranking-table td {
              padding: 8px;
              font-size: 14px;
            }
          }
        </style>
      </head>
      <body>
        <div class="container">
          <a href="/" class="back-button">\u623B\u308B</a>

          ${lastYearChampion ? `
          <div class="champion-banner">
            \u{1F3C6} ${lastYear}\u5E74\u306E\u30DE\u30B9\u30BF\u30FC: <strong>${lastYearChampion.name}</strong>\uFF08${lastYearChampion.count}\u56DE\uFF09
          </div>
          ` : ""}

          <h1>${currentYear}\u5E74 \u30AB\u30A6\u30F3\u30C8\u30E9\u30F3\u30AD\u30F3\u30B0</h1>
          <table class="ranking-table">
            <thead>
              <tr>
                <th>\u9806\u4F4D</th>
                <th>\u540D\u524D</th>
                <th>\u30AB\u30A6\u30F3\u30C8\u6570</th>
              </tr>
            </thead>
            <tbody>
              ${rankings.map((user, index) => `
                <tr class="rank-${index + 1}">
                  <td>${index + 1}</td>
                  <td><a href="/user/${user.userId}" class="user-link">${user.name}</a></td>
                  <td>${user.count}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>

          ${lastYearSamePeriodRankings && lastYearSamePeriodRankings.length > 0 ? `
          <h2 class="comparison-title">${lastYear}\u5E74 \u540C\u671F\u9593\u30E9\u30F3\u30AD\u30F3\u30B0\uFF08\u53C2\u8003\uFF09</h2>
          <table class="ranking-table comparison-table">
            <thead>
              <tr>
                <th>\u9806\u4F4D</th>
                <th>\u540D\u524D</th>
                <th>\u30AB\u30A6\u30F3\u30C8\u6570</th>
              </tr>
            </thead>
            <tbody>
              ${lastYearSamePeriodRankings.map((user, index) => `
                <tr>
                  <td>${index + 1}</td>
                  <td><a href="/user/${user.userId}" class="user-link">${user.name}</a></td>
                  <td>${user.count}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
          ` : ""}
        </div>

        <div id="chart-container" class="mt-8" style="height: 400px; width: 100%;">
          <h2 class="text-xl font-bold mb-4">\u30AB\u30A6\u30F3\u30C8\u63A8\u79FB</h2>
          <div style="height: 400px; position: relative;">
            <canvas id="timeChart"></canvas>
          </div>
        </div>

        <!-- Chart.js\u306E\u8AAD\u307F\u8FBC\u307F -->
        <script src="https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js"><\/script>
        
        <script>
          ${scriptContent}
        <\/script>
      </body>
    </html>
  `;
}
__name(createRankingPage, "createRankingPage");

// src/handlers/ranking.js
async function handleRanking(request, env) {
  try {
    const jstNow = nowJST();
    const currentYear = jstNow.getUTCFullYear();
    const lastYear = currentYear - 1;
    const currentYearStart = `${currentYear}-01-01 00:00:00`;
    const lastYearStart = `${lastYear}-01-01 00:00:00`;
    const month = String(jstNow.getUTCMonth() + 1).padStart(2, "0");
    const day = String(jstNow.getUTCDate()).padStart(2, "0");
    const lastYearSameDay = `${lastYear}-${month}-${day} 23:59:59`;
    const rankings = await env.DB.prepare(`
      SELECT l.userId, u.name, COUNT(*) as count
      FROM link l
      JOIN user_info u ON l.userId = u.userId
      WHERE l.date >= ?
      GROUP BY l.userId
      ORDER BY count DESC
      LIMIT 100
    `).bind(currentYearStart).all();
    const lastYearChampion = await env.DB.prepare(`
      SELECT l.userId, u.name, COUNT(*) as count
      FROM link l
      JOIN user_info u ON l.userId = u.userId
      WHERE l.date >= ? AND l.date < ?
      GROUP BY l.userId
      ORDER BY count DESC
      LIMIT 1
    `).bind(lastYearStart, currentYearStart).first();
    const lastYearSamePeriodRankings = await env.DB.prepare(`
      SELECT l.userId, u.name, COUNT(*) as count
      FROM link l
      JOIN user_info u ON l.userId = u.userId
      WHERE l.date >= ? AND l.date <= ?
      GROUP BY l.userId
      ORDER BY count DESC
      LIMIT 10
    `).bind(lastYearStart, lastYearSameDay).all();
    const top10Users = rankings.results.slice(0, 10);
    let timeseriesData = { results: [] };
    if (top10Users.length > 0) {
      timeseriesData = await env.DB.prepare(`
        SELECT l.userId, l.date, u.name,
          ROW_NUMBER() OVER (PARTITION BY l.userId ORDER BY l.date ASC) as yearCount
        FROM link l
        JOIN user_info u ON l.userId = u.userId
        WHERE l.userId IN (${top10Users.map(() => "?").join(",")})
          AND l.date >= ?
        ORDER BY l.date
      `).bind(...top10Users.map((user) => user.userId), currentYearStart).all();
    }
    let lastYearChampionTimeseries = { results: [] };
    if (lastYearChampion) {
      lastYearChampionTimeseries = await env.DB.prepare(`
        SELECT l.userId, l.date, u.name,
          ROW_NUMBER() OVER (ORDER BY l.date ASC) as yearCount
        FROM link l
        JOIN user_info u ON l.userId = u.userId
        WHERE l.userId = ? AND l.date >= ? AND l.date <= ?
        ORDER BY l.date
      `).bind(lastYearChampion.userId, lastYearStart, lastYearSameDay).all();
    }
    return new Response(createRankingPage(
      rankings.results,
      timeseriesData.results,
      lastYearChampion,
      lastYearSamePeriodRankings.results,
      currentYear,
      lastYear,
      lastYearChampionTimeseries.results
    ), {
      headers: { "Content-Type": "text/html;charset=utf-8" }
    });
  } catch (error) {
    console.error("\u30E9\u30F3\u30AD\u30F3\u30B0\u53D6\u5F97\u30A8\u30E9\u30FC:", error);
    return new Response("\u30E9\u30F3\u30AD\u30F3\u30B0\u306E\u53D6\u5F97\u4E2D\u306B\u30A8\u30E9\u30FC\u304C\u767A\u751F\u3057\u307E\u3057\u305F", {
      status: 500,
      headers: { "Content-Type": "text/plain;charset=utf-8" }
    });
  }
}
__name(handleRanking, "handleRanking");

// src/handlers/userDetail.js
init_checked_fetch();
init_modules_watch_stub();

// src/templates/userDetail.js
init_checked_fetch();
init_modules_watch_stub();
function createUserDetailPage(userInfo, linkHistory, yearCount, currentYear) {
  return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1">
          <title>${userInfo.name}\u3055\u3093\u306E\u8A73\u7D30</title>
          <style>
            body {
              font-family: sans-serif;
              max-width: 800px;
              margin: 0 auto;
              padding: 20px;
            }
            .container {
              display: flex;
              flex-direction: column;
              align-items: center;
              gap: 20px;
            }
            .back-button {
              display: inline-block;
              padding: 10px 20px;
              background-color: #00b900;
              color: white;
              text-decoration: none;
              border-radius: 4px;
              margin-bottom: 20px;
            }
            .user-info {
              text-align: center;
              margin-bottom: 30px;
            }
            .count {
              font-size: 24px;
              font-weight: bold;
              color: #00b900;
              margin: 10px 0;
            }
            .history-table {
              width: 100%;
              border-collapse: collapse;
              background-color: white;
              box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
              border-radius: 8px;
              overflow: hidden;
            }
            .history-table th,
            .history-table td {
              padding: 12px;
              text-align: left;
              border-bottom: 1px solid #eee;
            }
            .history-table th {
              background-color: #f8f8f8;
              font-weight: bold;
            }
            .history-table tr:last-child td {
              border-bottom: none;
            }
            .link-cell {
              max-width: 300px;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
            }
            .link-cell a {
              color: #00b900;
              text-decoration: none;
            }
            .link-cell a:hover {
              text-decoration: underline;
            }
            @media (max-width: 480px) {
              .history-table th,
              .history-table td {
                padding: 8px;
                font-size: 14px;
              }
            }
          </style>
        </head>
        <body>
          <div class="container">
            <a href="/ranking" class="back-button">\u30E9\u30F3\u30AD\u30F3\u30B0\u306B\u623B\u308B</a>
            
            <div class="user-info">
              <h1>${userInfo.name}\u3055\u3093\u306E\u8A18\u9332</h1>
              <div class="count">${currentYear}\u5E74\u30AB\u30A6\u30F3\u30C8\u6570: ${yearCount}</div>
            </div>
  
            <table class="history-table">
              <thead>
                <tr>
                  <th>\u30AB\u30A6\u30F3\u30C8</th>
                  <th>\u30EA\u30F3\u30AF</th>
                  <th>\u65E5\u4ED8</th>
                </tr>
              </thead>
              <tbody>
                ${linkHistory.map((entry) => `
                  <tr>
                    <td>${entry.yearCount}</td>
                    <td class="link-cell">
                      ${entry.link ? `<a href="${entry.link}" target="_blank">${entry.link}</a>` : "-"}
                    </td>
                    <td>${new Date(entry.date).toLocaleString("ja-JP")}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </body>
      </html>
    `;
}
__name(createUserDetailPage, "createUserDetailPage");

// src/handlers/userDetail.js
async function handleUserDetail(request, env) {
  try {
    const userId = new URL(request.url).pathname.split("/")[2];
    if (!userId) {
      return new Response("\u30E6\u30FC\u30B6\u30FCID\u304C\u5FC5\u8981\u3067\u3059", {
        status: 400,
        headers: { "Content-Type": "text/plain;charset=utf-8" }
      });
    }
    const jstNow = nowJST();
    const currentYear = jstNow.getUTCFullYear();
    const currentYearStart = `${currentYear}-01-01 00:00:00`;
    const userInfo = await env.DB.prepare(
      "SELECT * FROM user_info WHERE userId = ?"
    ).bind(userId).first();
    if (!userInfo) {
      return new Response("\u30E6\u30FC\u30B6\u30FC\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093", {
        status: 404,
        headers: { "Content-Type": "text/plain;charset=utf-8" }
      });
    }
    const yearCount = await env.DB.prepare(`
      SELECT COUNT(*) as count
      FROM link
      WHERE userId = ? AND date >= ?
    `).bind(userId, currentYearStart).first();
    const linkHistory = await env.DB.prepare(`
      SELECT count, link, date,
        ROW_NUMBER() OVER (ORDER BY date ASC) as yearCount
      FROM link
      WHERE userId = ? AND link IS NOT NULL AND date >= ?
      ORDER BY date DESC
      LIMIT 50
    `).bind(userId, currentYearStart).all();
    return new Response(createUserDetailPage(userInfo, linkHistory.results, yearCount.count, currentYear), {
      headers: { "Content-Type": "text/html;charset=utf-8" }
    });
  } catch (error) {
    console.error("\u30E6\u30FC\u30B6\u30FC\u8A73\u7D30\u53D6\u5F97\u30A8\u30E9\u30FC:", error);
    return new Response("\u30E6\u30FC\u30B6\u30FC\u8A73\u7D30\u306E\u53D6\u5F97\u4E2D\u306B\u30A8\u30E9\u30FC\u304C\u767A\u751F\u3057\u307E\u3057\u305F", {
      status: 500,
      headers: { "Content-Type": "text/plain;charset=utf-8" }
    });
  }
}
__name(handleUserDetail, "handleUserDetail");

// src/handlers/adult.js
init_checked_fetch();
init_modules_watch_stub();

// src/constants/adult.js
init_checked_fetch();
init_modules_watch_stub();
var SEARCH_KEYWORDS = [
  // === 容姿 ===
  { id: 1, ja: "\u53EF\u611B\u3044", en: "cute", category: "appearance", type: "video" },
  { id: 2, ja: "\u7F8E\u5C11\u5973", en: "beautiful girl", category: "appearance", type: "video" },
  { id: 3, ja: "\u7AE5\u9854", en: "baby face", category: "appearance", type: "video" },
  { id: 4, ja: "\u30ED\u30EA", en: "loli", category: "appearance", type: "video" },
  { id: 5, ja: "\u65E5\u713C\u3051", en: "tanned", category: "appearance", type: "video" },
  { id: 6, ja: "\u30E1\u30AC\u30CD", en: "glasses", category: "appearance", type: "video" },
  { id: 7, ja: "\u5C0F\u67C4", en: "petite", category: "appearance", type: "video" },
  { id: 8, ja: "\u30B9\u30EA\u30E0", en: "slim", category: "appearance", type: "video" },
  { id: 9, ja: "\u307D\u3063\u3061\u3083\u308A", en: "chubby", category: "appearance", type: "video" },
  { id: 10, ja: "\u719F\u5973", en: "mature", category: "appearance", type: "video" },
  { id: 11, ja: "\u91D1\u9AEA", en: "blonde", category: "appearance", type: "video" },
  { id: 12, ja: "\u30C4\u30A4\u30F3\u30C6\u30FC\u30EB", en: "pigtails", category: "appearance", type: "video" },
  { id: 13, ja: "\u30DD\u30CB\u30FC\u30C6\u30FC\u30EB", en: "ponytail", category: "appearance", type: "video" },
  { id: 14, ja: "\u30B7\u30E7\u30FC\u30C8\u30AB\u30C3\u30C8", en: "short hair", category: "appearance", type: "video" },
  { id: 15, ja: "\u598A\u5A66", en: "pregnant", category: "appearance", type: "video" },
  { id: 16, ja: "AV\u5973\u512A", en: "pornstar", category: "appearance", type: "video" },
  { id: 17, ja: "\u8272\u767D", en: "fair skin", category: "appearance", type: "video" },
  { id: 18, ja: "\u9ED2\u9AEA", en: "black hair", category: "appearance", type: "video" },
  { id: 19, ja: "\u8336\u9AEA", en: "brown hair", category: "appearance", type: "video" },
  { id: 20, ja: "\u30ED\u30F3\u30B0\u30D8\u30A2", en: "long hair", category: "appearance", type: "video" },
  { id: 21, ja: "\u30DC\u30D6", en: "bob", category: "appearance", type: "video" },
  { id: 22, ja: "\u304A\u56E3\u5B50", en: "bun hair", category: "appearance", type: "video" },
  { id: 23, ja: "\u4E09\u3064\u7DE8\u307F", en: "braid", category: "appearance", type: "video" },
  { id: 24, ja: "\u30AE\u30E3\u30EB", en: "gal", category: "appearance", type: "video" },
  { id: 25, ja: "\u6E05\u695A", en: "innocent", category: "appearance", type: "video" },
  { id: 26, ja: "\u304A\u5B22\u69D8", en: "princess", category: "appearance", type: "video" },
  { id: 27, ja: "\u5730\u5473", en: "plain", category: "appearance", type: "video" },
  { id: 28, ja: "\u7F8E\u4EBA", en: "beauty", category: "appearance", type: "video" },
  { id: 29, ja: "\u30E2\u30C7\u30EB", en: "model", category: "appearance", type: "video" },
  { id: 30, ja: "\u30B0\u30E9\u30D3\u30A2", en: "gravure", category: "appearance", type: "video" },
  { id: 31, ja: "\u30A2\u30A4\u30C9\u30EB", en: "idol", category: "appearance", type: "video" },
  { id: 32, ja: "\u7B4B\u8089", en: "muscular", category: "appearance", type: "video" },
  { id: 33, ja: "\u30B9\u30EC\u30F3\u30C0\u30FC", en: "slender", category: "appearance", type: "video" },
  { id: 34, ja: "\u3080\u3063\u3061\u308A", en: "plump", category: "appearance", type: "video" },
  { id: 35, ja: "\u30C7\u30D6", en: "BBW", category: "appearance", type: "video" },
  { id: 36, ja: "\u305D\u3070\u304B\u3059", en: "freckles", category: "appearance", type: "video" },
  { id: 37, ja: "\u516B\u91CD\u6B6F", en: "snaggletooth", category: "appearance", type: "video" },
  // === 体位 ===
  { id: 50, ja: "\u9A0E\u4E57\u4F4D", en: "cowgirl", category: "position", type: "video" },
  { id: 51, ja: "\u30D0\u30C3\u30AF", en: "doggy style", category: "position", type: "video" },
  { id: 52, ja: "\u6B63\u5E38\u4F4D", en: "missionary", category: "position", type: "video" },
  { id: 53, ja: "\u7ACB\u4F4D", en: "standing", category: "position", type: "video" },
  { id: 54, ja: "\u5EA7\u4F4D", en: "sitting", category: "position", type: "video" },
  { id: 55, ja: "\u5074\u4F4D", en: "spooning", category: "position", type: "video" },
  { id: 56, ja: "\u5F8C\u80CC\u4F4D", en: "rear entry", category: "position", type: "video" },
  { id: 57, ja: "\u5BFE\u9762\u5EA7\u4F4D", en: "face to face", category: "position", type: "video" },
  { id: 58, ja: "\u99C5\u5F01", en: "standing carry", category: "position", type: "video" },
  { id: 59, ja: "\u9006\u9A0E\u4E57\u4F4D", en: "reverse cowgirl", category: "position", type: "video" },
  { id: 60, ja: "\u307E\u3093\u3050\u308A\u8FD4\u3057", en: "piledriver", category: "position", type: "video" },
  { id: 61, ja: "\u677E\u8449\u5D29\u3057", en: "scissors", category: "position", type: "video" },
  // === プレイスタイル ===
  { id: 100, ja: "\u4E2D\u51FA\u3057", en: "creampie", category: "play", type: "video" },
  { id: 101, ja: "\u751F\u633F\u5165", en: "bareback", category: "play", type: "video" },
  { id: 102, ja: "\u9854\u5C04", en: "facial", category: "play", type: "video" },
  { id: 103, ja: "\u6F6E\u5439\u304D", en: "squirting", category: "play", type: "video" },
  { id: 104, ja: "\u30D1\u30A4\u30BA\u30EA", en: "titfuck", category: "play", type: "video" },
  { id: 105, ja: "\u624B\u30B3\u30AD", en: "handjob", category: "play", type: "video" },
  { id: 106, ja: "\u8DB3\u30B3\u30AD", en: "footjob", category: "play", type: "video" },
  { id: 107, ja: "\u30AA\u30CA\u30CB\u30FC", en: "masturbation", category: "play", type: "video" },
  { id: 108, ja: "\u30AF\u30F3\u30CB", en: "cunnilingus", category: "play", type: "video" },
  { id: 109, ja: "\u624B\u30DE\u30F3", en: "fingering", category: "play", type: "video" },
  { id: 110, ja: "\u30A2\u30CA\u30EB", en: "anal", category: "play", type: "video" },
  { id: 111, ja: "3P", en: "threesome", category: "play", type: "video" },
  { id: 112, ja: "\u4E71\u4EA4", en: "orgy", category: "play", type: "video" },
  { id: 113, ja: "\u3076\u3063\u304B\u3051", en: "bukkake", category: "play", type: "video" },
  { id: 114, ja: "\u3054\u3063\u304F\u3093", en: "cum swallow", category: "play", type: "video" },
  { id: 115, ja: "4P", en: "foursome", category: "play", type: "video" },
  { id: 116, ja: "2\u7A74\u540C\u6642", en: "double penetration", category: "play", type: "video" },
  { id: 117, ja: "\u7D20\u80A1", en: "intercrural", category: "play", type: "video" },
  { id: 118, ja: "\u5C3B\u30B3\u30AD", en: "assjob", category: "play", type: "video" },
  { id: 119, ja: "\u814B\u30B3\u30AD", en: "armpit job", category: "play", type: "video" },
  { id: 120, ja: "\u8033\u8210\u3081", en: "ear licking", category: "play", type: "video" },
  { id: 121, ja: "\u4E73\u9996\u8210\u3081", en: "nipple licking", category: "play", type: "video" },
  { id: 122, ja: "\u4E73\u9996\u8CAC\u3081", en: "nipple play", category: "play", type: "video" },
  { id: 123, ja: "\u30AD\u30B9", en: "kiss", category: "play", type: "video" },
  { id: 124, ja: "\u30C7\u30A3\u30FC\u30D7\u30AD\u30B9", en: "french kiss", category: "play", type: "video" },
  { id: 125, ja: "\u30D9\u30ED\u30C1\u30E5\u30FC", en: "tongue kiss", category: "play", type: "video" },
  { id: 126, ja: "\u8907\u6570\u30D7\u30EC\u30A4", en: "group sex", category: "play", type: "video" },
  { id: 127, ja: "\u9023\u7D9A\u4E2D\u51FA\u3057", en: "multiple creampie", category: "play", type: "video" },
  { id: 128, ja: "\u5927\u91CF\u4E2D\u51FA\u3057", en: "massive creampie", category: "play", type: "video" },
  { id: 129, ja: "\u53E3\u5185\u767A\u5C04", en: "cum in mouth", category: "play", type: "video" },
  { id: 130, ja: "\u9023\u7D9A\u7D76\u9802", en: "multiple orgasm", category: "play", type: "video" },
  { id: 131, ja: "\u5BF8\u6B62\u3081", en: "edging", category: "play", type: "video" },
  { id: 132, ja: "\u304A\u6383\u9664\u30D5\u30A7\u30E9", en: "cleaning blowjob", category: "play", type: "video" },
  // === オーラル ===
  { id: 150, ja: "\u30D5\u30A7\u30E9", en: "blowjob", category: "oral", type: "video" },
  { id: 151, ja: "\u30A4\u30E9\u30DE\u30C1\u30AA", en: "deepthroat", category: "oral", type: "video" },
  { id: 152, ja: "\u30B7\u30C3\u30AF\u30B9\u30CA\u30A4\u30F3", en: "sixty nine", category: "oral", type: "video" },
  { id: 153, ja: "\u30D0\u30AD\u30E5\u30FC\u30E0\u30D5\u30A7\u30E9", en: "vacuum blowjob", category: "oral", type: "video" },
  { id: 154, ja: "\u3058\u3085\u307D\u30D5\u30A7\u30E9", en: "sloppy blowjob", category: "oral", type: "video" },
  { id: 155, ja: "W\u30D5\u30A7\u30E9", en: "double blowjob", category: "oral", type: "video" },
  { id: 156, ja: "\u7389\u8210\u3081", en: "ball licking", category: "oral", type: "video" },
  { id: 157, ja: "\u30A2\u30CA\u30EB\u8210\u3081", en: "rimjob", category: "oral", type: "video" },
  { id: 158, ja: "\u5168\u8EAB\u30EA\u30C3\u30D7", en: "body licking", category: "oral", type: "video" },
  // === ムービースタイル ===
  { id: 200, ja: "\u7121\u4FEE\u6B63", en: "uncensored", category: "movie", type: "video" },
  { id: 201, ja: "\u30CF\u30E1\u64AE\u308A", en: "POV", category: "movie", type: "video" },
  { id: 202, ja: "\u500B\u4EBA\u64AE\u5F71", en: "homemade", category: "movie", type: "video" },
  { id: 203, ja: "\u76D7\u64AE", en: "hidden cam", category: "movie", type: "video" },
  { id: 204, ja: "\u8997\u304D", en: "voyeur", category: "movie", type: "video" },
  { id: 205, ja: "\u4E3B\u89B3", en: "POV", category: "movie", type: "video" },
  { id: 206, ja: "VR", en: "VR", category: "movie", type: "video" },
  { id: 207, ja: "4K", en: "4K", category: "movie", type: "video" },
  { id: 208, ja: "\u9AD8\u753B\u8CEA", en: "HD", category: "movie", type: "video" },
  { id: 209, ja: "\u30C9\u30AD\u30E5\u30E1\u30F3\u30C8", en: "documentary", category: "movie", type: "video" },
  { id: 210, ja: "\u30C9\u30E9\u30DE", en: "drama", category: "movie", type: "video" },
  { id: 211, ja: "\u4F01\u753B", en: "variety", category: "movie", type: "video" },
  { id: 212, ja: "\u30C7\u30D3\u30E5\u30FC", en: "debut", category: "movie", type: "video" },
  { id: 213, ja: "\u72EC\u5360", en: "exclusive", category: "movie", type: "video" },
  { id: 214, ja: "\u30D1\u30F3\u30C1\u30E9", en: "upskirt", category: "movie", type: "video" },
  { id: 215, ja: "\u80F8\u30C1\u30E9", en: "downblouse", category: "movie", type: "video" },
  // === コスチューム ===
  { id: 250, ja: "\u5236\u670D", en: "school uniform", category: "costume", type: "video" },
  { id: 251, ja: "\u5973\u5B50\u6821\u751F", en: "schoolgirl", category: "costume", type: "video" },
  { id: 252, ja: "\u30B3\u30B9\u30D7\u30EC", en: "cosplay", category: "costume", type: "video" },
  { id: 253, ja: "\u30E1\u30A4\u30C9", en: "maid", category: "costume", type: "video" },
  { id: 254, ja: "\u770B\u8B77\u5E2B", en: "nurse", category: "costume", type: "video" },
  { id: 255, ja: "OL", en: "office lady", category: "costume", type: "video" },
  { id: 256, ja: "\u79D8\u66F8", en: "secretary", category: "costume", type: "video" },
  { id: 257, ja: "\u30C1\u30A2\u30AC\u30FC\u30EB", en: "cheerleader", category: "costume", type: "video" },
  { id: 258, ja: "\u6C34\u7740", en: "swimsuit", category: "costume", type: "video" },
  { id: 259, ja: "\u30D3\u30AD\u30CB", en: "bikini", category: "costume", type: "video" },
  { id: 260, ja: "\u4E0B\u7740", en: "lingerie", category: "costume", type: "video" },
  { id: 261, ja: "\u30D1\u30F3\u30B9\u30C8", en: "pantyhose", category: "costume", type: "video" },
  { id: 262, ja: "\u7DB2\u30BF\u30A4\u30C4", en: "fishnet", category: "costume", type: "video" },
  { id: 263, ja: "\u7740\u7269", en: "kimono", category: "costume", type: "video" },
  { id: 264, ja: "\u30D0\u30CB\u30FC\u30AC\u30FC\u30EB", en: "bunny girl", category: "costume", type: "video" },
  { id: 265, ja: "\u4F53\u64CD\u670D", en: "gym uniform", category: "costume", type: "video" },
  { id: 266, ja: "\u30B9\u30AF\u6C34", en: "school swimsuit", category: "costume", type: "video" },
  { id: 267, ja: "\u30D6\u30EB\u30DE", en: "bloomers", category: "costume", type: "video" },
  { id: 268, ja: "\u5973\u6559\u5E2B", en: "teacher", category: "costume", type: "video" },
  { id: 269, ja: "\u5973\u533B", en: "female doctor", category: "costume", type: "video" },
  { id: 270, ja: "CA", en: "stewardess", category: "costume", type: "video" },
  { id: 271, ja: "\u8B66\u5B98", en: "police", category: "costume", type: "video" },
  { id: 272, ja: "\u5973\u5B50\u30A2\u30CA", en: "announcer", category: "costume", type: "video" },
  { id: 273, ja: "\u30EC\u30AA\u30BF\u30FC\u30C9", en: "leotard", category: "costume", type: "video" },
  { id: 274, ja: "\u30DC\u30C7\u30A3\u30B3\u30F3", en: "bodycon", category: "costume", type: "video" },
  { id: 275, ja: "\u30DF\u30CB\u30B9\u30AB", en: "miniskirt", category: "costume", type: "video" },
  { id: 276, ja: "\u30BF\u30A4\u30C8\u30B9\u30AB\u30FC\u30C8", en: "tight skirt", category: "costume", type: "video" },
  { id: 277, ja: "\u30CB\u30FC\u30CF\u30A4", en: "knee high", category: "costume", type: "video" },
  { id: 278, ja: "\u30AC\u30FC\u30BF\u30FC", en: "garter belt", category: "costume", type: "video" },
  { id: 279, ja: "T\u30D0\u30C3\u30AF", en: "thong", category: "costume", type: "video" },
  { id: 280, ja: "\u30CE\u30FC\u30D6\u30E9", en: "no bra", category: "costume", type: "video" },
  { id: 281, ja: "\u30CE\u30FC\u30D1\u30F3", en: "no panties", category: "costume", type: "video" },
  { id: 282, ja: "\u30A6\u30A8\u30C7\u30A3\u30F3\u30B0\u30C9\u30EC\u30B9", en: "wedding dress", category: "costume", type: "video" },
  { id: 283, ja: "\u6D74\u8863", en: "yukata", category: "costume", type: "video" },
  { id: 284, ja: "\u30C1\u30E3\u30A4\u30CA\u30C9\u30EC\u30B9", en: "china dress", category: "costume", type: "video" },
  { id: 285, ja: "\u30A8\u30D7\u30ED\u30F3", en: "apron", category: "costume", type: "video" },
  { id: 286, ja: "\u30B5\u30F3\u30BF", en: "santa", category: "costume", type: "video" },
  { id: 287, ja: "\u5DEB\u5973", en: "shrine maiden", category: "costume", type: "video" },
  { id: 288, ja: "\u30EC\u30FC\u30B9\u30AF\u30A4\u30FC\u30F3", en: "race queen", category: "costume", type: "video" },
  { id: 289, ja: "\u30AD\u30E3\u30F3\u30DA\u30FC\u30F3\u30AC\u30FC\u30EB", en: "campaign girl", category: "costume", type: "video" },
  { id: 290, ja: "\u30A8\u30B9\u30C6\u30C6\u30A3\u30B7\u30E3\u30F3", en: "esthetician", category: "costume", type: "video" },
  { id: 291, ja: "\u30E9\u30F3\u30B8\u30A7\u30EA\u30FC", en: "lingerie", category: "costume", type: "video" },
  { id: 292, ja: "\u30CF\u30A4\u30EC\u30B0", en: "high leg", category: "costume", type: "video" },
  { id: 293, ja: "\u7AF6\u6CF3\u6C34\u7740", en: "racing swimsuit", category: "costume", type: "video" },
  // === シチュエーション ===
  { id: 350, ja: "\u7D20\u4EBA", en: "amateur", category: "situation", type: "video" },
  { id: 351, ja: "\u4EBA\u59BB", en: "married woman", category: "situation", type: "video" },
  { id: 352, ja: "\u4E0D\u502B", en: "affair", category: "situation", type: "video" },
  { id: 353, ja: "\u5BDD\u53D6\u3089\u308C", en: "cuckold", category: "situation", type: "video" },
  { id: 354, ja: "\u30CA\u30F3\u30D1", en: "pick up", category: "situation", type: "video" },
  { id: 355, ja: "\u75F4\u6F22", en: "groping", category: "situation", type: "video" },
  { id: 356, ja: "\u30DE\u30C3\u30B5\u30FC\u30B8", en: "massage", category: "situation", type: "video" },
  { id: 357, ja: "\u9154\u3063\u6255\u3044", en: "drunk", category: "situation", type: "video" },
  { id: 358, ja: "\u30AB\u30C3\u30D7\u30EB", en: "couple", category: "situation", type: "video" },
  { id: 359, ja: "\u9006\u30CA\u30F3", en: "reverse pick up", category: "situation", type: "video" },
  { id: 360, ja: "\u51FA\u4F1A\u3044\u7CFB", en: "dating app", category: "situation", type: "video" },
  { id: 361, ja: "\u30C7\u30EA\u30D8\u30EB", en: "call girl", category: "situation", type: "video" },
  { id: 362, ja: "\u30BD\u30FC\u30D7", en: "soapland", category: "situation", type: "video" },
  { id: 363, ja: "\u30D4\u30F3\u30B5\u30ED", en: "pink salon", category: "situation", type: "video" },
  { id: 364, ja: "\u30D8\u30EB\u30B9", en: "health", category: "situation", type: "video" },
  { id: 365, ja: "\u98A8\u4FD7", en: "sex worker", category: "situation", type: "video" },
  { id: 366, ja: "\u63F4\u4EA4", en: "compensated dating", category: "situation", type: "video" },
  { id: 367, ja: "\u30D1\u30D1\u6D3B", en: "sugar dating", category: "situation", type: "video" },
  { id: 368, ja: "\u5408\u30B3\u30F3", en: "mixer", category: "situation", type: "video" },
  { id: 369, ja: "\u76F8\u5E2D", en: "shared seating", category: "situation", type: "video" },
  { id: 370, ja: "\u6642\u9593\u505C\u6B62", en: "time stop", category: "situation", type: "video" },
  { id: 371, ja: "\u50AC\u7720", en: "hypnosis", category: "situation", type: "video" },
  { id: 372, ja: "\u5A9A\u85AC", en: "aphrodisiac", category: "situation", type: "video" },
  { id: 373, ja: "\u7761\u7720", en: "sleeping", category: "situation", type: "video" },
  { id: 374, ja: "\u591C\u9019\u3044", en: "night crawling", category: "situation", type: "video" },
  { id: 375, ja: "\u5BDD\u53D6\u308A", en: "netori", category: "situation", type: "video" },
  { id: 376, ja: "\u6D6E\u6C17", en: "cheating", category: "situation", type: "video" },
  { id: 377, ja: "\u9006\u30EC\u30A4\u30D7", en: "reverse rape", category: "situation", type: "video" },
  { id: 378, ja: "\u8A98\u60D1", en: "seduction", category: "situation", type: "video" },
  { id: 379, ja: "\u7AE5\u8C9E", en: "virgin boy", category: "situation", type: "video" },
  { id: 380, ja: "\u7B46\u304A\u308D\u3057", en: "first time", category: "situation", type: "video" },
  { id: 381, ja: "\u521D\u64AE\u308A", en: "first shoot", category: "situation", type: "video" },
  { id: 382, ja: "\u30BB\u30C3\u30AF\u30B9\u30EC\u30B9", en: "sexless", category: "situation", type: "video" },
  { id: 383, ja: "\u6B32\u6C42\u4E0D\u6E80", en: "frustrated", category: "situation", type: "video" },
  { id: 384, ja: "\u767A\u60C5", en: "in heat", category: "situation", type: "video" },
  { id: 385, ja: "\u9732\u51FA", en: "exhibitionist", category: "situation", type: "video" },
  { id: 386, ja: "\u7F9E\u6065", en: "shame", category: "situation", type: "video" },
  { id: 387, ja: "\u6211\u6162", en: "endurance", category: "situation", type: "video" },
  { id: 388, ja: "\u304A\u3082\u3089\u3057", en: "wetting", category: "situation", type: "video" },
  // === ロケーション ===
  { id: 400, ja: "\u6E29\u6CC9", en: "hot spring", category: "location", type: "video" },
  { id: 401, ja: "\u30AA\u30D5\u30A3\u30B9", en: "office", category: "location", type: "video" },
  { id: 402, ja: "\u91CE\u5916", en: "outdoor", category: "location", type: "video" },
  { id: 403, ja: "\u30DB\u30C6\u30EB", en: "hotel", category: "location", type: "video" },
  { id: 404, ja: "\u30E9\u30D6\u30DB", en: "love hotel", category: "location", type: "video" },
  { id: 405, ja: "\u75C5\u9662", en: "hospital", category: "location", type: "video" },
  { id: 406, ja: "\u5B66\u6821", en: "school", category: "location", type: "video" },
  { id: 407, ja: "\u6559\u5BA4", en: "classroom", category: "location", type: "video" },
  { id: 408, ja: "\u30C8\u30A4\u30EC", en: "toilet", category: "location", type: "video" },
  { id: 409, ja: "\u66F4\u8863\u5BA4", en: "locker room", category: "location", type: "video" },
  { id: 410, ja: "\u96FB\u8ECA", en: "train", category: "location", type: "video" },
  { id: 411, ja: "\u30D0\u30B9", en: "bus", category: "location", type: "video" },
  { id: 412, ja: "\u8ECA", en: "car", category: "location", type: "video" },
  { id: 413, ja: "\u30AB\u30E9\u30AA\u30B1", en: "karaoke", category: "location", type: "video" },
  { id: 414, ja: "\u6F2B\u55AB", en: "manga cafe", category: "location", type: "video" },
  { id: 415, ja: "\u30D7\u30FC\u30EB", en: "pool", category: "location", type: "video" },
  { id: 416, ja: "\u30D3\u30FC\u30C1", en: "beach", category: "location", type: "video" },
  { id: 417, ja: "\u65C5\u9928", en: "ryokan", category: "location", type: "video" },
  { id: 418, ja: "\u30D0\u30B9\u30EB\u30FC\u30E0", en: "bathroom", category: "location", type: "video" },
  { id: 419, ja: "\u30AD\u30C3\u30C1\u30F3", en: "kitchen", category: "location", type: "video" },
  { id: 420, ja: "\u7384\u95A2", en: "entrance", category: "location", type: "video" },
  { id: 421, ja: "\u5ECA\u4E0B", en: "hallway", category: "location", type: "video" },
  { id: 422, ja: "\u968E\u6BB5", en: "stairs", category: "location", type: "video" },
  { id: 423, ja: "\u30D9\u30E9\u30F3\u30C0", en: "balcony", category: "location", type: "video" },
  { id: 424, ja: "\u5C4B\u4E0A", en: "rooftop", category: "location", type: "video" },
  { id: 425, ja: "\u516C\u5712", en: "park", category: "location", type: "video" },
  { id: 426, ja: "\u99D0\u8ECA\u5834", en: "parking lot", category: "location", type: "video" },
  { id: 427, ja: "\u30B8\u30E0", en: "gym", category: "location", type: "video" },
  { id: 428, ja: "\u30A8\u30B9\u30C6", en: "spa", category: "location", type: "video" },
  // === 身体 ===
  { id: 450, ja: "\u5DE8\u4E73", en: "big tits", category: "body", type: "video" },
  { id: 451, ja: "\u7206\u4E73", en: "huge tits", category: "body", type: "video" },
  { id: 452, ja: "\u8CA7\u4E73", en: "small tits", category: "body", type: "video" },
  { id: 453, ja: "\u5FAE\u4E73", en: "tiny tits", category: "body", type: "video" },
  { id: 454, ja: "\u7F8E\u4E73", en: "beautiful tits", category: "body", type: "video" },
  { id: 455, ja: "\u5DE8\u5C3B", en: "big ass", category: "body", type: "video" },
  { id: 456, ja: "\u7F8E\u5C3B", en: "beautiful ass", category: "body", type: "video" },
  { id: 457, ja: "\u30C7\u30AB\u5C3B", en: "huge ass", category: "body", type: "video" },
  { id: 458, ja: "\u30D1\u30A4\u30D1\u30F3", en: "shaved", category: "body", type: "video" },
  { id: 459, ja: "\u525B\u6BDB", en: "hairy", category: "body", type: "video" },
  { id: 460, ja: "\u6BCD\u4E73", en: "lactation", category: "body", type: "video" },
  { id: 461, ja: "\u4E73\u9996", en: "nipple", category: "body", type: "video" },
  { id: 462, ja: "\u4E73\u8F2A", en: "areola", category: "body", type: "video" },
  { id: 463, ja: "\u9665\u6CA1\u4E73\u9996", en: "inverted nipple", category: "body", type: "video" },
  { id: 464, ja: "\u30C7\u30AB\u4E73\u8F2A", en: "big areola", category: "body", type: "video" },
  { id: 465, ja: "\u5782\u308C\u4E73", en: "saggy tits", category: "body", type: "video" },
  { id: 466, ja: "\u5F62\u306E\u826F\u3044\u4E73", en: "perky tits", category: "body", type: "video" },
  { id: 467, ja: "\u304F\u3073\u308C", en: "slim waist", category: "body", type: "video" },
  { id: 468, ja: "\u7F8E\u811A", en: "beautiful legs", category: "body", type: "video" },
  { id: 469, ja: "\u592A\u3082\u3082", en: "thighs", category: "body", type: "video" },
  { id: 470, ja: "\u7F8E\u8DB3", en: "beautiful feet", category: "body", type: "video" },
  { id: 471, ja: "\u30D3\u30E9\u30D3\u30E9", en: "labia", category: "body", type: "video" },
  { id: 472, ja: "\u30AF\u30EA\u30C8\u30EA\u30B9", en: "clit", category: "body", type: "video" },
  { id: 473, ja: "\u9577\u8EAB", en: "tall", category: "body", type: "video" },
  { id: 474, ja: "\u4F4E\u8EAB\u9577", en: "short", category: "body", type: "video" },
  { id: 475, ja: "\u8179\u7B4B", en: "abs", category: "body", type: "video" },
  { id: 476, ja: "\u9396\u9AA8", en: "collarbone", category: "body", type: "video" },
  { id: 477, ja: "\u3046\u306A\u3058", en: "nape", category: "body", type: "video" },
  // === ジャンル ===
  { id: 500, ja: "\u30EC\u30BA", en: "lesbian", category: "genre", type: "video" },
  { id: 501, ja: "SM", en: "BDSM", category: "genre", type: "video" },
  { id: 502, ja: "\u7DCA\u7E1B", en: "bondage", category: "genre", type: "video" },
  { id: 503, ja: "\u75F4\u5973", en: "slut", category: "genre", type: "video" },
  { id: 504, ja: "\u8F2A\u59E6", en: "gangbang", category: "genre", type: "video" },
  { id: 505, ja: "\u8FD1\u89AA\u76F8\u59E6", en: "incest", category: "genre", type: "video" },
  { id: 506, ja: "\u30CB\u30E5\u30FC\u30CF\u30FC\u30D5", en: "shemale", category: "genre", type: "video" },
  { id: 507, ja: "\u30A2\u30CB\u30E1", en: "hentai", category: "genre", type: "video" },
  { id: 508, ja: "M\u5973", en: "submissive", category: "genre", type: "video" },
  { id: 509, ja: "S\u5973", en: "dominant", category: "genre", type: "video" },
  { id: 510, ja: "\u5973\u738B\u69D8", en: "mistress", category: "genre", type: "video" },
  { id: 511, ja: "M\u7537", en: "male submissive", category: "genre", type: "video" },
  { id: 512, ja: "\u5973\u88C5", en: "crossdress", category: "genre", type: "video" },
  { id: 513, ja: "\u7537\u306E\u5A18", en: "trap", category: "genre", type: "video" },
  { id: 514, ja: "\u3075\u305F\u306A\u308A", en: "futanari", category: "genre", type: "video" },
  { id: 515, ja: "\u30CF\u30FC\u30EC\u30E0", en: "harem", category: "genre", type: "video" },
  { id: 516, ja: "\u9006\u30CF\u30FC\u30EC\u30E0", en: "reverse harem", category: "genre", type: "video" },
  { id: 517, ja: "\u30B9\u30EF\u30C3\u30D4\u30F3\u30B0", en: "swapping", category: "genre", type: "video" },
  // === フェティッシュ ===
  { id: 550, ja: "\u8DB3\u30D5\u30A7\u30C1", en: "foot fetish", category: "fetish", type: "video" },
  { id: 551, ja: "\u811A\u30D5\u30A7\u30C1", en: "leg fetish", category: "fetish", type: "video" },
  { id: 552, ja: "\u5C3B\u30D5\u30A7\u30C1", en: "ass fetish", category: "fetish", type: "video" },
  { id: 553, ja: "\u4E73\u30D5\u30A7\u30C1", en: "breast fetish", category: "fetish", type: "video" },
  { id: 554, ja: "\u30D1\u30F3\u30B9\u30C8\u30D5\u30A7\u30C1", en: "pantyhose fetish", category: "fetish", type: "video" },
  { id: 555, ja: "\u5302\u3044\u30D5\u30A7\u30C1", en: "smell fetish", category: "fetish", type: "video" },
  { id: 556, ja: "\u30D1\u30F3\u30C4\u30D5\u30A7\u30C1", en: "panty fetish", category: "fetish", type: "video" },
  { id: 557, ja: "\u30D6\u30E9\u30D5\u30A7\u30C1", en: "bra fetish", category: "fetish", type: "video" },
  { id: 558, ja: "\u553E\u6DB2\u30D5\u30A7\u30C1", en: "saliva fetish", category: "fetish", type: "video" },
  { id: 559, ja: "\u6C57\u30D5\u30A7\u30C1", en: "sweat fetish", category: "fetish", type: "video" },
  { id: 560, ja: "\u814B\u30D5\u30A7\u30C1", en: "armpit fetish", category: "fetish", type: "video" },
  { id: 561, ja: "\u5C3F\u30D5\u30A7\u30C1", en: "pee fetish", category: "fetish", type: "video" },
  { id: 562, ja: "\u30B9\u30AB\u30C8\u30ED", en: "scat", category: "fetish", type: "video" },
  { id: 563, ja: "\u653E\u5C3F", en: "pissing", category: "fetish", type: "video" },
  { id: 564, ja: "\u98F2\u5C3F", en: "pee drinking", category: "fetish", type: "video" },
  { id: 565, ja: "\u6D63\u8178", en: "enema", category: "fetish", type: "video" },
  { id: 566, ja: "\u30A2\u30CA\u30EB\u62E1\u5F35", en: "anal gaping", category: "fetish", type: "video" },
  { id: 567, ja: "\u30D5\u30A3\u30B9\u30C8", en: "fisting", category: "fetish", type: "video" },
  { id: 568, ja: "\u7A92\u606F", en: "choking", category: "fetish", type: "video" },
  { id: 569, ja: "\u30B9\u30D1\u30F3\u30AD\u30F3\u30B0", en: "spanking", category: "fetish", type: "video" },
  { id: 570, ja: "\u9854\u9762\u9A0E\u4E57", en: "facesitting", category: "fetish", type: "video" },
  { id: 571, ja: "\u304F\u3059\u3050\u308A", en: "tickling", category: "fetish", type: "video" },
  { id: 572, ja: "\u8A00\u8449\u8CAC\u3081", en: "verbal humiliation", category: "fetish", type: "video" },
  { id: 573, ja: "\u6DEB\u8A9E", en: "dirty talk", category: "fetish", type: "video" },
  { id: 574, ja: "\u6388\u4E73", en: "breastfeeding", category: "fetish", type: "video" },
  { id: 575, ja: "\u6BCD\u4E73\u30D7\u30EC\u30A4", en: "lactation play", category: "fetish", type: "video" },
  // === 年代 ===
  { id: 600, ja: "10\u4EE3", en: "teen", category: "age", type: "video" },
  { id: 601, ja: "20\u4EE3", en: "twenties", category: "age", type: "video" },
  { id: 602, ja: "30\u4EE3", en: "thirties", category: "age", type: "video" },
  { id: 603, ja: "40\u4EE3", en: "forties", category: "age", type: "video" },
  { id: 604, ja: "50\u4EE3", en: "fifties", category: "age", type: "video" },
  { id: 605, ja: "\u51E6\u5973", en: "virgin", category: "age", type: "video" },
  { id: 606, ja: "MILF", en: "MILF", category: "age", type: "video" },
  { id: 607, ja: "\u9AD8\u9F62\u719F\u5973", en: "granny", category: "age", type: "video" },
  { id: 608, ja: "\u4E94\u5341\u8DEF", en: "fifty", category: "age", type: "video" },
  { id: 609, ja: "\u516D\u5341\u8DEF", en: "sixty", category: "age", type: "video" },
  { id: 610, ja: "\u9084\u66A6", en: "over sixty", category: "age", type: "video" },
  // === 関係性 ===
  { id: 650, ja: "\u6BCD", en: "mother", category: "relationship", type: "video" },
  { id: 651, ja: "\u7FA9\u6BCD", en: "stepmother", category: "relationship", type: "video" },
  { id: 652, ja: "\u59C9", en: "sister", category: "relationship", type: "video" },
  { id: 653, ja: "\u59B9", en: "younger sister", category: "relationship", type: "video" },
  { id: 654, ja: "\u7FA9\u59C9", en: "stepsister", category: "relationship", type: "video" },
  { id: 655, ja: "\u7FA9\u59B9", en: "younger stepsister", category: "relationship", type: "video" },
  { id: 656, ja: "\u5A18", en: "daughter", category: "relationship", type: "video" },
  { id: 657, ja: "\u7FA9\u5A18", en: "stepdaughter", category: "relationship", type: "video" },
  { id: 658, ja: "\u53D4\u6BCD", en: "aunt", category: "relationship", type: "video" },
  { id: 659, ja: "\u59EA", en: "niece", category: "relationship", type: "video" },
  { id: 660, ja: "\u5F93\u59C9\u59B9", en: "cousin", category: "relationship", type: "video" },
  { id: 661, ja: "\u7956\u6BCD", en: "grandmother", category: "relationship", type: "video" },
  { id: 662, ja: "\u5AC1", en: "wife", category: "relationship", type: "video" },
  { id: 663, ja: "\u5F7C\u5973", en: "girlfriend", category: "relationship", type: "video" },
  { id: 664, ja: "\u5143\u30AB\u30CE", en: "ex girlfriend", category: "relationship", type: "video" },
  { id: 665, ja: "\u96A3\u4EBA", en: "neighbor", category: "relationship", type: "video" },
  { id: 666, ja: "\u540C\u50DA", en: "coworker", category: "relationship", type: "video" },
  { id: 667, ja: "\u4E0A\u53F8", en: "boss", category: "relationship", type: "video" },
  { id: 668, ja: "\u90E8\u4E0B", en: "subordinate", category: "relationship", type: "video" },
  { id: 669, ja: "\u5148\u751F", en: "teacher", category: "relationship", type: "video" },
  { id: 670, ja: "\u751F\u5F92", en: "student", category: "relationship", type: "video" },
  { id: 671, ja: "\u5BB6\u5EAD\u6559\u5E2B", en: "tutor", category: "relationship", type: "video" },
  { id: 672, ja: "\u53CC\u5B50", en: "twins", category: "relationship", type: "video" },
  { id: 673, ja: "\u89AA\u5B50\u4E3C", en: "mother daughter", category: "relationship", type: "video" },
  { id: 674, ja: "\u59C9\u59B9\u4E3C", en: "sisters", category: "relationship", type: "video" },
  // === 国籍・人種 ===
  { id: 700, ja: "\u65E5\u672C\u4EBA", en: "japanese", category: "nationality", type: "video" },
  { id: 701, ja: "\u97D3\u56FD\u4EBA", en: "korean", category: "nationality", type: "video" },
  { id: 702, ja: "\u4E2D\u56FD\u4EBA", en: "chinese", category: "nationality", type: "video" },
  { id: 703, ja: "\u53F0\u6E7E\u4EBA", en: "taiwanese", category: "nationality", type: "video" },
  { id: 704, ja: "\u30A2\u30B8\u30A2\u4EBA", en: "asian", category: "nationality", type: "video" },
  { id: 705, ja: "\u767D\u4EBA", en: "caucasian", category: "nationality", type: "video" },
  { id: 706, ja: "\u9ED2\u4EBA", en: "black", category: "nationality", type: "video" },
  { id: 707, ja: "\u30E9\u30C6\u30F3", en: "latina", category: "nationality", type: "video" },
  { id: 708, ja: "\u5916\u56FD\u4EBA", en: "foreigner", category: "nationality", type: "video" },
  { id: 709, ja: "\u30CF\u30FC\u30D5", en: "mixed", category: "nationality", type: "video" },
  { id: 710, ja: "\u56FD\u969B\u30AB\u30C3\u30D7\u30EB", en: "interracial", category: "nationality", type: "video" },
  // === 器具・道具 ===
  { id: 750, ja: "\u30D0\u30A4\u30D6", en: "vibrator", category: "tools", type: "video" },
  { id: 751, ja: "\u30ED\u30FC\u30BF\u30FC", en: "egg vibrator", category: "tools", type: "video" },
  { id: 752, ja: "\u30C7\u30A3\u30EB\u30C9", en: "dildo", category: "tools", type: "video" },
  { id: 753, ja: "\u96FB\u30DE", en: "magic wand", category: "tools", type: "video" },
  { id: 754, ja: "\u30ED\u30FC\u30B7\u30E7\u30F3", en: "lotion", category: "tools", type: "video" },
  { id: 755, ja: "\u30AA\u30A4\u30EB", en: "oil", category: "tools", type: "video" },
  { id: 756, ja: "\u30A2\u30CA\u30EB\u30D0\u30A4\u30D6", en: "anal vibrator", category: "tools", type: "video" },
  { id: 757, ja: "\u30A2\u30CA\u30EB\u30D3\u30FC\u30BA", en: "anal beads", category: "tools", type: "video" },
  { id: 758, ja: "\u30A2\u30CA\u30EB\u30D7\u30E9\u30B0", en: "butt plug", category: "tools", type: "video" },
  { id: 759, ja: "\u7E04", en: "rope", category: "tools", type: "video" },
  { id: 760, ja: "\u624B\u9320", en: "handcuffs", category: "tools", type: "video" },
  { id: 761, ja: "\u76EE\u96A0\u3057", en: "blindfold", category: "tools", type: "video" },
  { id: 762, ja: "\u733F\u3050\u3064\u308F", en: "ball gag", category: "tools", type: "video" },
  { id: 763, ja: "\u97AD", en: "whip", category: "tools", type: "video" },
  { id: 764, ja: "\u30ED\u30A6\u30BD\u30AF", en: "candle wax", category: "tools", type: "video" },
  { id: 765, ja: "\u4E73\u9996\u30AF\u30EA\u30C3\u30D7", en: "nipple clamps", category: "tools", type: "video" },
  { id: 766, ja: "\u30B3\u30F3\u30C9\u30FC\u30E0", en: "condom", category: "tools", type: "video" },
  { id: 767, ja: "\u30D4\u30F3\u30AF\u30ED\u30FC\u30BF\u30FC", en: "pink rotor", category: "tools", type: "video" },
  { id: 768, ja: "\u62D8\u675F\u5177", en: "restraints", category: "tools", type: "video" },
  { id: 769, ja: "\u30DE\u30B7\u30F3\u30D0\u30A4\u30D6", en: "fucking machine", category: "tools", type: "video" },
  // === その他 ===
  { id: 800, ja: "\u7D76\u9802", en: "orgasm", category: "other", type: "video" },
  { id: 801, ja: "\u30A2\u30AF\u30E1", en: "climax", category: "other", type: "video" },
  { id: 802, ja: "\u30A4\u30AD\u9854", en: "orgasm face", category: "other", type: "video" },
  { id: 803, ja: "\u30A2\u30D8\u9854", en: "ahegao", category: "other", type: "video" },
  { id: 804, ja: "\u767D\u76EE", en: "eyes rolling", category: "other", type: "video" },
  { id: 805, ja: "\u75D9\u6523", en: "convulsion", category: "other", type: "video" },
  { id: 806, ja: "\u5931\u7981", en: "incontinence", category: "other", type: "video" },
  { id: 807, ja: "\u6D99\u76EE", en: "teary eyes", category: "other", type: "video" },
  { id: 808, ja: "\u30E8\u30C0\u30EC", en: "drool", category: "other", type: "video" },
  { id: 809, ja: "\u6C57\u3060\u304F", en: "sweaty", category: "other", type: "video" },
  { id: 810, ja: "\u5598\u304E\u58F0", en: "moaning", category: "other", type: "video" },
  { id: 811, ja: "\u6211\u6162\u6C41", en: "precum", category: "other", type: "video" },
  { id: 812, ja: "\u30B6\u30FC\u30E1\u30F3", en: "cum", category: "other", type: "video" },
  { id: 813, ja: "\u7CBE\u98F2", en: "cum drinking", category: "other", type: "video" },
  { id: 814, ja: "\u30B4\u30C3\u30AF\u30F3", en: "swallowing", category: "other", type: "video" },
  { id: 815, ja: "\u53E3\u5185\u5C04\u7CBE", en: "cum in mouth", category: "other", type: "video" },
  { id: 816, ja: "\u5927\u91CF\u767A\u5C04", en: "huge cumshot", category: "other", type: "video" },
  { id: 817, ja: "\u9023\u7D9A\u5C04\u7CBE", en: "multiple cumshot", category: "other", type: "video" },
  // === 漫画用キーワード ===
  { id: 900, ja: "NTR", en: "ntr", category: "genre", type: "manga" },
  { id: 901, ja: "\u50AC\u7720", en: "hypnosis", category: "genre", type: "manga" },
  { id: 902, ja: "\u89E6\u624B", en: "tentacle", category: "genre", type: "manga" },
  { id: 903, ja: "\u5973\u4F53\u5316", en: "genderswap", category: "genre", type: "manga" },
  { id: 904, ja: "\u5DE8\u4E73", en: "big breasts", category: "body", type: "manga" },
  { id: 905, ja: "\u30ED\u30EA", en: "loli", category: "appearance", type: "manga" },
  { id: 906, ja: "\u4EBA\u59BB", en: "married woman", category: "situation", type: "manga" },
  { id: 907, ja: "\u75F4\u6F22", en: "molester", category: "situation", type: "manga" },
  { id: 908, ja: "JK", en: "schoolgirl", category: "costume", type: "manga" },
  { id: 909, ja: "\u30E1\u30A4\u30C9", en: "maid", category: "costume", type: "manga" },
  { id: 910, ja: "\u3075\u305F\u306A\u308A", en: "futanari", category: "genre", type: "manga" },
  { id: 911, ja: "\u767E\u5408", en: "yuri", category: "genre", type: "manga" },
  { id: 912, ja: "BL", en: "yaoi", category: "genre", type: "manga" },
  { id: 913, ja: "\u30B7\u30E7\u30BF", en: "shota", category: "appearance", type: "manga" },
  { id: 914, ja: "\u9675\u8FB1", en: "violation", category: "genre", type: "manga" },
  { id: 915, ja: "\u8ABF\u6559", en: "training", category: "genre", type: "manga" },
  { id: 916, ja: "\u5FEB\u697D\u5815\u3061", en: "corruption", category: "genre", type: "manga" },
  { id: 917, ja: "\u5B55\u307E\u305B", en: "impregnation", category: "genre", type: "manga" },
  { id: 918, ja: "\u6BCD\u4E73", en: "lactation", category: "body", type: "manga" },
  { id: 919, ja: "\u30A2\u30CA\u30EB", en: "anal", category: "play", type: "manga" },
  { id: 920, ja: "\u4E71\u4EA4", en: "orgy", category: "play", type: "manga" },
  { id: 921, ja: "\u8F2A\u59E6", en: "gangbang", category: "genre", type: "manga" },
  { id: 922, ja: "\u8FD1\u89AA\u76F8\u59E6", en: "incest", category: "genre", type: "manga" },
  { id: 923, ja: "\u59C9", en: "sister", category: "relationship", type: "manga" },
  { id: 924, ja: "\u59B9", en: "younger sister", category: "relationship", type: "manga" },
  { id: 925, ja: "\u6BCD", en: "mother", category: "relationship", type: "manga" },
  { id: 926, ja: "\u719F\u5973", en: "mature", category: "appearance", type: "manga" },
  { id: 927, ja: "\u30AE\u30E3\u30EB", en: "gal", category: "appearance", type: "manga" },
  { id: 928, ja: "\u9ED2\u30AE\u30E3\u30EB", en: "dark gal", category: "appearance", type: "manga" },
  { id: 929, ja: "OL", en: "office lady", category: "costume", type: "manga" },
  { id: 930, ja: "\u5973\u6559\u5E2B", en: "teacher", category: "costume", type: "manga" },
  { id: 931, ja: "\u770B\u8B77\u5E2B", en: "nurse", category: "costume", type: "manga" },
  { id: 932, ja: "\u6C34\u7740", en: "swimsuit", category: "costume", type: "manga" },
  { id: 933, ja: "\u30B3\u30B9\u30D7\u30EC", en: "cosplay", category: "costume", type: "manga" },
  { id: 934, ja: "\u7570\u7A2E\u59E6", en: "monster", category: "genre", type: "manga" },
  { id: 935, ja: "\u30AA\u30FC\u30AF", en: "orc", category: "genre", type: "manga" },
  { id: 936, ja: "\u30B4\u30D6\u30EA\u30F3", en: "goblin", category: "genre", type: "manga" },
  { id: 937, ja: "\u30A8\u30EB\u30D5", en: "elf", category: "appearance", type: "manga" },
  { id: 938, ja: "\u7363\u4EBA", en: "furry", category: "genre", type: "manga" },
  { id: 939, ja: "TS", en: "ts", category: "genre", type: "manga" },
  { id: 940, ja: "\u9006\u30EC\u30A4\u30D7", en: "reverse rape", category: "genre", type: "manga" },
  { id: 941, ja: "\u304A\u306D\u30B7\u30E7\u30BF", en: "oneshota", category: "genre", type: "manga" },
  { id: 942, ja: "\u5DE8\u6839", en: "big dick", category: "body", type: "manga" },
  { id: 943, ja: "\u4E2D\u51FA\u3057", en: "creampie", category: "play", type: "manga" },
  { id: 944, ja: "\u9854\u5C04", en: "facial", category: "play", type: "manga" },
  { id: 945, ja: "\u30D1\u30A4\u30BA\u30EA", en: "paizuri", category: "play", type: "manga" },
  { id: 946, ja: "\u30D5\u30A7\u30E9", en: "blowjob", category: "oral", type: "manga" },
  { id: 947, ja: "\u8DB3\u30B3\u30AD", en: "footjob", category: "play", type: "manga" },
  { id: 948, ja: "\u5BDD\u53D6\u3089\u308C", en: "netorare", category: "situation", type: "manga" },
  { id: 949, ja: "\u5BDD\u53D6\u308A", en: "netori", category: "situation", type: "manga" },
  { id: 950, ja: "\u6D6E\u6C17", en: "cheating", category: "situation", type: "manga" },
  { id: 951, ja: "\u9732\u51FA", en: "exhibitionism", category: "situation", type: "manga" },
  { id: 952, ja: "\u91CE\u5916", en: "outdoor", category: "location", type: "manga" },
  { id: 953, ja: "\u5B66\u6821", en: "school", category: "location", type: "manga" },
  { id: 954, ja: "\u96FB\u8ECA", en: "train", category: "location", type: "manga" },
  { id: 955, ja: "\u30CF\u30FC\u30EC\u30E0", en: "harem", category: "genre", type: "manga" },
  { id: 956, ja: "\u30E9\u30D6\u30E9\u30D6", en: "lovey dovey", category: "genre", type: "manga" },
  { id: 957, ja: "\u7D14\u611B", en: "pure love", category: "genre", type: "manga" },
  { id: 958, ja: "\u30A4\u30C1\u30E3\u30E9\u30D6", en: "sweet love", category: "genre", type: "manga" }
];
var VIDEO_PERFORMERS = [
  // 人気AV女優
  { id: 1, name: "\u4E09\u4E0A\u60A0\u4E9C", romaji: "Yua Mikami" },
  { id: 2, name: "\u6A4B\u672C\u3042\u308A\u306A", romaji: "Arina Hashimoto" },
  { id: 3, name: "\u660E\u65E5\u82B1\u30AD\u30E9\u30E9", romaji: "Kirara Asuka" },
  { id: 4, name: "\u5409\u6CA2\u660E\u6B69", romaji: "Akiho Yoshizawa" },
  { id: 5, name: "\u6CE2\u591A\u91CE\u7D50\u8863", romaji: "Yui Hatano" },
  { id: 6, name: "\u8475\u3064\u304B\u3055", romaji: "Tsukasa Aoi" },
  { id: 7, name: "\u5929\u4F7F\u3082\u3048", romaji: "Moe Amatsuka" },
  { id: 8, name: "\u6843\u4E43\u6728\u304B\u306A", romaji: "Kana Momonogi" },
  { id: 9, name: "\u6DF1\u7530\u3048\u3044\u307F", romaji: "Eimi Fukada" },
  { id: 10, name: "\u5C0F\u5009\u7531\u83DC", romaji: "Yuna Ogura" },
  { id: 11, name: "\u67B6\u4E43\u3086\u3089", romaji: "Yura Kano" },
  { id: 12, name: "\u6CB3\u5317\u5F69\u82B1", romaji: "Saika Kawakita" },
  { id: 13, name: "\u6953\u30AB\u30EC\u30F3", romaji: "Karen Kaede" },
  { id: 14, name: "\u4F0A\u85E4\u821E\u96EA", romaji: "Mayuki Ito" },
  { id: 15, name: "\u661F\u5BAE\u4E00\u82B1", romaji: "Ichika Hoshimiya" },
  { id: 16, name: "\u7F8E\u8C37\u6731\u91CC", romaji: "Akari Mitani" },
  { id: 17, name: "\u77F3\u539F\u5E0C\u671B", romaji: "Nozomi Ishihara" },
  { id: 18, name: "\u4E03\u6CA2\u307F\u3042", romaji: "Mia Nanasawa" },
  { id: 19, name: "\u5742\u9053\u307F\u308B", romaji: "Miru Sakamichi" },
  { id: 20, name: "\u6C38\u702C\u3086\u3044", romaji: "Yui Nagase" },
  { id: 21, name: "\u677E\u672C\u3044\u3061\u304B", romaji: "Ichika Matsumoto" },
  { id: 22, name: "\u65E5\u5411\u3046\u307F", romaji: "Umi Hinata" },
  { id: 23, name: "\u5E83\u702C\u308A\u304A\u306A", romaji: "Riona Hirose" },
  { id: 24, name: "\u77F3\u5DDD\u6FAA", romaji: "Mio Ishikawa" },
  { id: 25, name: "\u6953\u3075\u3046\u3042", romaji: "Fua Kaede" },
  { id: 26, name: "\u6709\u6751\u306E\u305E\u307F", romaji: "Nozomi Arimura" },
  { id: 27, name: "\u65E5\u4E0B\u90E8\u52A0\u5948", romaji: "Kana Kusakabe" },
  { id: 28, name: "\u6DBC\u68EE\u308C\u3080", romaji: "Remu Suzumori" },
  { id: 29, name: "\u5965\u7530\u54B2", romaji: "Saki Okuda" },
  { id: 30, name: "\u84EE\u5B9F\u30AF\u30EC\u30A2", romaji: "Kurea Hasumi" },
  { id: 31, name: "JULIA", romaji: "JULIA" },
  { id: 32, name: "\u7BE0\u7530\u3086\u3046", romaji: "Yuu Shinoda" },
  { id: 33, name: "\u53E4\u5DDD\u3044\u304A\u308A", romaji: "Iori Kogawa" },
  { id: 34, name: "\u4F50\u3005\u6728\u3042\u304D", romaji: "Aki Sasaki" },
  { id: 35, name: "\u767D\u77F3\u8309\u8389\u5948", romaji: "Marina Shiraishi" },
  { id: 36, name: "\u795E\u5BAE\u5BFA\u30CA\u30AA", romaji: "Nao Jinguji" },
  { id: 37, name: "\u7F8E\u7AF9\u3059\u305A", romaji: "Suzu Mitake" },
  { id: 38, name: "\u4E8C\u968E\u5802\u5922", romaji: "Yume Nikaido" },
  { id: 39, name: "\u521D\u5DDD\u307F\u306A\u307F", romaji: "Minami Hatsukawa" },
  { id: 40, name: "\u7FBD\u54B2\u307F\u306F\u308B", romaji: "Miharu Usa" },
  { id: 41, name: "\u5712\u7530\u307F\u304A\u3093", romaji: "Mion Sonoda" },
  { id: 42, name: "\u7D17\u5009\u307E\u306A", romaji: "Mana Sakura" },
  { id: 43, name: "\u4E0A\u539F\u4E9C\u8863", romaji: "Ai Uehara" },
  { id: 44, name: "\u5E0C\u5D0E\u30B8\u30A7\u30B7\u30AB", romaji: "Jessica Kizaki" },
  { id: 45, name: "\u5927\u6A4B\u672A\u4E45", romaji: "Miku Ohashi" },
  { id: 46, name: "\u9EBB\u7F8E\u3086\u307E", romaji: "Yuma Asami" },
  { id: 47, name: "Rio", romaji: "Rio" },
  { id: 48, name: "\u5E0C\u5FD7\u3042\u3044\u306E", romaji: "Aino Kishi" },
  { id: 49, name: "\u304B\u3059\u307F\u679C\u7A42", romaji: "Kaho Kasumi" },
  { id: 50, name: "\u5DDD\u4E0A\u3086\u3046", romaji: "Yuu Kawakami" },
  { id: 51, name: "\u98A8\u9593\u3086\u307F", romaji: "Yumi Kazama" },
  { id: 52, name: "\u5317\u6761\u9EBB\u5983", romaji: "Maki Hojo" },
  { id: 53, name: "\u5C0F\u5411\u7F8E\u5948\u5B50", romaji: "Minako Komukai" },
  { id: 54, name: "\u85E4\u6D66\u3081\u3050", romaji: "Megu Fujiura" },
  { id: 55, name: "\u7F8E\u6CE2\u3042\u3059\u304B", romaji: "Asuka Minami" },
  { id: 56, name: "\u65E5\u5411\u5742 \u308A\u3093", romaji: "Rin Hinasaka" },
  { id: 57, name: "H\u30AB\u30C3\u30D7", romaji: "H cup" },
  { id: 58, name: "\u3042\u3084\u307F\u65EC\u679C", romaji: "Shunka Ayami" },
  { id: 59, name: "\u6C34\u535C\u3055\u304F\u3089", romaji: "Sakura Miura" },
  { id: 60, name: "\u5B89\u9F4B\u3089\u3089", romaji: "Rara Anzai" },
  { id: 61, name: "\u3064\u307C\u307F", romaji: "Tsubomi" },
  { id: 62, name: "\u685C\u7A7A\u3082\u3082", romaji: "Momo Sakura" },
  { id: 63, name: "\u85E4\u4E95\u3044\u3088\u306A", romaji: "Iyona Fujii" },
  { id: 64, name: "\u4F50\u77E5\u5B50", romaji: "Sachiko" },
  { id: 65, name: "\u7F8E\u4E43\u3059\u305A\u3081", romaji: "Suzume Mino" },
  { id: 66, name: "\u76F8\u6CA2\u307F\u306A\u307F", romaji: "Minami Aizawa" },
  { id: 67, name: "\u677E\u7530\u7F8E\u5B50", romaji: "Yoshiko Matsuda" },
  { id: 68, name: "\u5409\u9AD8\u5BE7\u3005", romaji: "Nene Yoshitaka" },
  { id: 69, name: "\u5927\u6D66\u771F\u5948\u7F8E", romaji: "Manami Oura" },
  { id: 70, name: "\u672C\u7530\u5CAC", romaji: "Misaki Honda" },
  { id: 71, name: "\u4E09\u539F\u307B\u306E\u304B", romaji: "Honoka Mihara" },
  { id: 72, name: "\u7F8E\u96F2\u3042\u3044", romaji: "Ai Mikumo" },
  { id: 73, name: "\u67A2\u6728\u3042\u304A\u3044", romaji: "Aoi Kururugi" },
  { id: 74, name: "\u53CB\u7530\u5F69\u4E5F\u9999", romaji: "Sayaka Tomoda" },
  { id: 75, name: "\u85E4\u68EE\u91CC\u7A42", romaji: "Riho Fujimori" },
  { id: 76, name: "\u767E\u6C38\u3055\u308A\u306A", romaji: "Sarina Momonaga" },
  { id: 77, name: "\u91CE\u3005\u6D66\u6696", romaji: "Non Nonoura" },
  { id: 78, name: "\u5C71\u5CB8\u9022\u82B1", romaji: "Aika Yamagishi" },
  { id: 79, name: "\u5357\u771F\u83DC\u679C", romaji: "Manaka Minami" },
  { id: 80, name: "\u52A0\u7F8E\u674F\u5948", romaji: "Anna Kami" }
];
var WORKS = [
  // アニメ
  { id: 1, name: "\u30DD\u30B1\u30C3\u30C8\u30E2\u30F3\u30B9\u30BF\u30FC", en: "Pokemon", category: "anime" },
  { id: 2, name: "\u30EF\u30F3\u30D4\u30FC\u30B9", en: "One Piece", category: "anime" },
  { id: 3, name: "\u30CA\u30EB\u30C8", en: "Naruto", category: "anime" },
  { id: 4, name: "\u9B3C\u6EC5\u306E\u5203", en: "Demon Slayer", category: "anime" },
  { id: 5, name: "\u9032\u6483\u306E\u5DE8\u4EBA", en: "Attack on Titan", category: "anime" },
  { id: 6, name: "\u546A\u8853\u5EFB\u6226", en: "Jujutsu Kaisen", category: "anime" },
  { id: 7, name: "\u30B9\u30D1\u30A4\u30D5\u30A1\u30DF\u30EA\u30FC", en: "Spy x Family", category: "anime" },
  { id: 8, name: "\u63A8\u3057\u306E\u5B50", en: "Oshi no Ko", category: "anime" },
  { id: 9, name: "\u30D6\u30EB\u30FC\u30A2\u30FC\u30AB\u30A4\u30D6", en: "Blue Archive", category: "game" },
  { id: 10, name: "\u539F\u795E", en: "Genshin Impact", category: "game" },
  { id: 11, name: "Fate", en: "Fate", category: "anime" },
  { id: 12, name: "\u30E9\u30D6\u30E9\u30A4\u30D6", en: "Love Live", category: "anime" },
  { id: 13, name: "\u30A2\u30A4\u30C9\u30EB\u30DE\u30B9\u30BF\u30FC", en: "Idolmaster", category: "game" },
  { id: 14, name: "\u8266\u968A\u3053\u308C\u304F\u3057\u3087\u3093", en: "Kantai Collection", category: "game" },
  { id: 15, name: "\u30A2\u30BA\u30FC\u30EB\u30EC\u30FC\u30F3", en: "Azur Lane", category: "game" },
  { id: 16, name: "\u30A6\u30DE\u5A18", en: "Uma Musume", category: "game" },
  { id: 17, name: "\u30D7\u30EA\u30B3\u30CD", en: "Princess Connect", category: "game" },
  { id: 18, name: "\u30DB\u30ED\u30E9\u30A4\u30D6", en: "Hololive", category: "vtuber" },
  { id: 19, name: "\u306B\u3058\u3055\u3093\u3058", en: "Nijisanji", category: "vtuber" },
  { id: 20, name: "\u30EA\u30BC\u30ED", en: "Re:Zero", category: "anime" },
  { id: 21, name: "\u3053\u306E\u3059\u3070", en: "Konosuba", category: "anime" },
  { id: 22, name: "\u76FE\u306E\u52C7\u8005", en: "Shield Hero", category: "anime" },
  { id: 23, name: "\u8EE2\u30B9\u30E9", en: "Tensura", category: "anime" },
  { id: 24, name: "\u30BD\u30FC\u30C9\u30A2\u30FC\u30C8\u30AA\u30F3\u30E9\u30A4\u30F3", en: "SAO", category: "anime" },
  { id: 25, name: "\u30A8\u30F4\u30A1\u30F3\u30B2\u30EA\u30AA\u30F3", en: "Evangelion", category: "anime" },
  { id: 26, name: "\u30C9\u30E9\u30B4\u30F3\u30DC\u30FC\u30EB", en: "Dragon Ball", category: "anime" },
  { id: 27, name: "\u3051\u3044\u304A\u3093", en: "K-ON", category: "anime" },
  { id: 28, name: "\u6DBC\u5BAE\u30CF\u30EB\u30D2", en: "Haruhi", category: "anime" },
  { id: 29, name: "\u307E\u3069\u30DE\u30AE", en: "Madoka Magica", category: "anime" },
  { id: 30, name: "\u3054\u3061\u3046\u3055", en: "Gochiusa", category: "anime" },
  { id: 31, name: "\u30C1\u30A7\u30F3\u30BD\u30FC\u30DE\u30F3", en: "Chainsaw Man", category: "anime" },
  { id: 32, name: "\u50D5\u306E\u30D2\u30FC\u30ED\u30FC\u30A2\u30AB\u30C7\u30DF\u30A2", en: "My Hero Academia", category: "anime" },
  { id: 33, name: "\u6771\u65B9Project", en: "Touhou", category: "game" },
  { id: 34, name: "\u30D5\u30A1\u30A4\u30CA\u30EB\u30D5\u30A1\u30F3\u30BF\u30B8\u30FC", en: "Final Fantasy", category: "game" },
  { id: 35, name: "\u30C9\u30E9\u30B4\u30F3\u30AF\u30A8\u30B9\u30C8", en: "Dragon Quest", category: "game" },
  { id: 36, name: "\u30DA\u30EB\u30BD\u30CA", en: "Persona", category: "game" },
  { id: 37, name: "\u30BC\u30EB\u30C0\u306E\u4F1D\u8AAC", en: "Zelda", category: "game" },
  { id: 38, name: "NieR", en: "NieR", category: "game" },
  { id: 39, name: "\u30B9\u30C8\u30EA\u30FC\u30C8\u30D5\u30A1\u30A4\u30BF\u30FC", en: "Street Fighter", category: "game" },
  { id: 40, name: "\u9244\u62F3", en: "Tekken", category: "game" },
  { id: 41, name: "DEAD OR ALIVE", en: "DOA", category: "game" },
  { id: 42, name: "\u30D0\u30A4\u30AA\u30CF\u30B6\u30FC\u30C9", en: "Resident Evil", category: "game" },
  { id: 43, name: "\u30D5\u30EA\u30FC\u30EC\u30F3", en: "Frieren", category: "anime" },
  { id: 44, name: "\u307C\u3063\u3061\u30FB\u3056\u30FB\u308D\u3063\u304F", en: "Bocchi the Rock", category: "anime" },
  { id: 45, name: "\u4E94\u7B49\u5206\u306E\u82B1\u5AC1", en: "Quintessential Quintuplets", category: "anime" },
  { id: 46, name: "\u304B\u3050\u3084\u69D8\u306F\u544A\u3089\u305B\u305F\u3044", en: "Kaguya-sama", category: "anime" },
  { id: 47, name: "\u30C8\u30CB\u30AB\u30AF\u30AB\u30EF\u30A4\u30A4", en: "Tonikawa", category: "anime" },
  { id: 48, name: "\u5F7C\u5973\u304A\u501F\u308A\u3057\u307E\u3059", en: "Rent a Girlfriend", category: "anime" },
  { id: 49, name: "\u30C0\u30F3\u307E\u3061", en: "Danmachi", category: "anime" },
  { id: 50, name: "\u30B0\u30E9\u30D6\u30EB", en: "Granblue Fantasy", category: "game" },
  { id: 51, name: "FGO", en: "Fate Grand Order", category: "game" },
  { id: 52, name: "\u5D29\u58CA\u30B9\u30BF\u30FC\u30EC\u30A4\u30EB", en: "Honkai Star Rail", category: "game" },
  { id: 53, name: "\u5B66\u5712\u30A2\u30A4\u30C9\u30EB\u30DE\u30B9\u30BF\u30FC", en: "Gakuen Idolmaster", category: "game" },
  { id: 54, name: "\u30D6\u30EB\u30A2\u30AB", en: "Blue Archive", category: "game" },
  { id: 55, name: "VTuber", en: "VTuber", category: "vtuber" },
  { id: 56, name: "\u3076\u3044\u3059\u307D", en: "Vspo", category: "vtuber" },
  { id: 57, name: "\u3042\u304A\u304E\u308A\u9AD8\u6821", en: "Aogiri High School", category: "vtuber" },
  { id: 58, name: "\u30CD\u30AF\u30ED\u30DE\u30F3\u30B9", en: "Necromance", category: "anime" },
  { id: 59, name: "\u9670\u306E\u5B9F\u529B\u8005\u306B\u306A\u308A\u305F\u304F\u3066", en: "Eminence in Shadow", category: "anime" },
  { id: 60, name: "\u7121\u8077\u8EE2\u751F", en: "Mushoku Tensei", category: "anime" }
];
var CHARACTERS = [
  // ポケモン
  { id: 1, name: "\u30AB\u30B9\u30DF", en: "Misty", work: "\u30DD\u30B1\u30C3\u30C8\u30E2\u30F3\u30B9\u30BF\u30FC" },
  { id: 2, name: "\u30CF\u30EB\u30AB", en: "May", work: "\u30DD\u30B1\u30C3\u30C8\u30E2\u30F3\u30B9\u30BF\u30FC" },
  { id: 3, name: "\u30D2\u30AB\u30EA", en: "Dawn", work: "\u30DD\u30B1\u30C3\u30C8\u30E2\u30F3\u30B9\u30BF\u30FC" },
  { id: 4, name: "\u30BB\u30EC\u30CA", en: "Serena", work: "\u30DD\u30B1\u30C3\u30C8\u30E2\u30F3\u30B9\u30BF\u30FC" },
  { id: 5, name: "\u30EA\u30FC\u30EA\u30A8", en: "Lillie", work: "\u30DD\u30B1\u30C3\u30C8\u30E2\u30F3\u30B9\u30BF\u30FC" },
  { id: 6, name: "\u30DE\u30EA\u30A3", en: "Marnie", work: "\u30DD\u30B1\u30C3\u30C8\u30E2\u30F3\u30B9\u30BF\u30FC" },
  { id: 7, name: "\u30B7\u30ED\u30CA", en: "Cynthia", work: "\u30DD\u30B1\u30C3\u30C8\u30E2\u30F3\u30B9\u30BF\u30FC" },
  { id: 8, name: "\u30CA\u30F3\u30B8\u30E3\u30E2", en: "Iono", work: "\u30DD\u30B1\u30C3\u30C8\u30E2\u30F3\u30B9\u30BF\u30FC" },
  // ワンピース
  { id: 10, name: "\u30CA\u30DF", en: "Nami", work: "\u30EF\u30F3\u30D4\u30FC\u30B9" },
  { id: 11, name: "\u30ED\u30D3\u30F3", en: "Robin", work: "\u30EF\u30F3\u30D4\u30FC\u30B9" },
  { id: 12, name: "\u30DC\u30A2\u30FB\u30CF\u30F3\u30B3\u30C3\u30AF", en: "Boa Hancock", work: "\u30EF\u30F3\u30D4\u30FC\u30B9" },
  { id: 13, name: "\u30E4\u30DE\u30C8", en: "Yamato", work: "\u30EF\u30F3\u30D4\u30FC\u30B9" },
  // 鬼滅の刃
  { id: 20, name: "\u7518\u9732\u5BFA\u871C\u7483", en: "Mitsuri", work: "\u9B3C\u6EC5\u306E\u5203" },
  { id: 21, name: "\u80E1\u8776\u3057\u306E\u3076", en: "Shinobu", work: "\u9B3C\u6EC5\u306E\u5203" },
  { id: 22, name: "\u79B0\u8C46\u5B50", en: "Nezuko", work: "\u9B3C\u6EC5\u306E\u5203" },
  // 呪術廻戦
  { id: 30, name: "\u91D8\u5D0E\u91CE\u8594\u8587", en: "Nobara", work: "\u546A\u8853\u5EFB\u6226" },
  { id: 31, name: "\u79AA\u9662\u771F\u5E0C", en: "Maki", work: "\u546A\u8853\u5EFB\u6226" },
  // スパイファミリー
  { id: 40, name: "\u30E8\u30EB", en: "Yor", work: "\u30B9\u30D1\u30A4\u30D5\u30A1\u30DF\u30EA\u30FC" },
  { id: 41, name: "\u30A2\u30FC\u30CB\u30E3", en: "Anya", work: "\u30B9\u30D1\u30A4\u30D5\u30A1\u30DF\u30EA\u30FC" },
  // 推しの子
  { id: 45, name: "\u30A2\u30A4", en: "Ai", work: "\u63A8\u3057\u306E\u5B50" },
  { id: 46, name: "\u30EB\u30D3\u30FC", en: "Ruby", work: "\u63A8\u3057\u306E\u5B50" },
  { id: 47, name: "\u9ED2\u5DDD\u3042\u304B\u306D", en: "Akane", work: "\u63A8\u3057\u306E\u5B50" },
  // ブルーアーカイブ
  { id: 50, name: "\u30A2\u30B9\u30CA", en: "Asuna", work: "\u30D6\u30EB\u30FC\u30A2\u30FC\u30AB\u30A4\u30D6" },
  { id: 51, name: "\u30DB\u30B7\u30CE", en: "Hoshino", work: "\u30D6\u30EB\u30FC\u30A2\u30FC\u30AB\u30A4\u30D6" },
  { id: 52, name: "\u30B7\u30ED\u30B3", en: "Shiroko", work: "\u30D6\u30EB\u30FC\u30A2\u30FC\u30AB\u30A4\u30D6" },
  { id: 53, name: "\u30DF\u30AB", en: "Mika", work: "\u30D6\u30EB\u30FC\u30A2\u30FC\u30AB\u30A4\u30D6" },
  { id: 54, name: "\u30A2\u30ED\u30CA", en: "Arona", work: "\u30D6\u30EB\u30FC\u30A2\u30FC\u30AB\u30A4\u30D6" },
  { id: 55, name: "\u30D7\u30E9\u30CA", en: "Plana", work: "\u30D6\u30EB\u30FC\u30A2\u30FC\u30AB\u30A4\u30D6" },
  { id: 56, name: "\u30D2\u30CA", en: "Hina", work: "\u30D6\u30EB\u30FC\u30A2\u30FC\u30AB\u30A4\u30D6" },
  { id: 57, name: "\u30A2\u30EB", en: "Aru", work: "\u30D6\u30EB\u30FC\u30A2\u30FC\u30AB\u30A4\u30D6" },
  // 原神
  { id: 60, name: "\u7518\u96E8", en: "Ganyu", work: "\u539F\u795E" },
  { id: 61, name: "\u523B\u6674", en: "Keqing", work: "\u539F\u795E" },
  { id: 62, name: "\u80E1\u6843", en: "Hu Tao", work: "\u539F\u795E" },
  { id: 63, name: "\u96F7\u96FB\u5C06\u8ECD", en: "Raiden Shogun", work: "\u539F\u795E" },
  { id: 64, name: "\u516B\u91CD\u795E\u5B50", en: "Yae Miko", work: "\u539F\u795E" },
  { id: 65, name: "\u30CA\u30D2\u30FC\u30C0", en: "Nahida", work: "\u539F\u795E" },
  { id: 66, name: "\u30D5\u30EA\u30FC\u30CA", en: "Furina", work: "\u539F\u795E" },
  // Fate
  { id: 70, name: "\u30BB\u30A4\u30D0\u30FC", en: "Saber", work: "Fate" },
  { id: 71, name: "\u9060\u5742\u51DB", en: "Rin Tohsaka", work: "Fate" },
  { id: 72, name: "\u9593\u6850\u685C", en: "Sakura", work: "Fate" },
  { id: 73, name: "\u30B8\u30E3\u30F3\u30CC", en: "Jeanne", work: "Fate" },
  { id: 74, name: "\u30DE\u30B7\u30E5", en: "Mash", work: "Fate" },
  { id: 75, name: "\u30B9\u30AB\u30B5\u30CF", en: "Scathach", work: "Fate" },
  { id: 76, name: "\u30A4\u30B7\u30E5\u30BF\u30EB", en: "Ishtar", work: "Fate" },
  // ホロライブ
  { id: 80, name: "\u767D\u4E0A\u30D5\u30D6\u30AD", en: "Shirakami Fubuki", work: "\u30DB\u30ED\u30E9\u30A4\u30D6" },
  { id: 81, name: "\u514E\u7530\u307A\u3053\u3089", en: "Usada Pekora", work: "\u30DB\u30ED\u30E9\u30A4\u30D6" },
  { id: 82, name: "\u5B9D\u9418\u30DE\u30EA\u30F3", en: "Houshou Marine", work: "\u30DB\u30ED\u30E9\u30A4\u30D6" },
  { id: 83, name: "\u661F\u8857\u3059\u3044\u305B\u3044", en: "Hoshimachi Suisei", work: "\u30DB\u30ED\u30E9\u30A4\u30D6" },
  { id: 84, name: "\u6E4A\u3042\u304F\u3042", en: "Minato Aqua", work: "\u30DB\u30ED\u30E9\u30A4\u30D6" },
  { id: 85, name: "\u5927\u7A7A\u30B9\u30D0\u30EB", en: "Oozora Subaru", work: "\u30DB\u30ED\u30E9\u30A4\u30D6" },
  { id: 86, name: "\u535A\u8863\u3053\u3088\u308A", en: "Hakui Koyori", work: "\u30DB\u30ED\u30E9\u30A4\u30D6" },
  { id: 87, name: "\u3055\u304F\u3089\u307F\u3053", en: "Sakura Miko", work: "\u30DB\u30ED\u30E9\u30A4\u30D6" },
  // にじさんじ
  { id: 90, name: "\u6708\u30CE\u7F8E\u514E", en: "Tsukino Mito", work: "\u306B\u3058\u3055\u3093\u3058" },
  { id: 91, name: "\u6A0B\u53E3\u6953", en: "Higuchi Kaede", work: "\u306B\u3058\u3055\u3093\u3058" },
  { id: 92, name: "\u30EA\u30BC\u30FB\u30D8\u30EB\u30A8\u30B9\u30BF", en: "Lize Helesta", work: "\u306B\u3058\u3055\u3093\u3058" },
  { id: 93, name: "\u7B39\u6728\u54B2", en: "Sasaki Saku", work: "\u306B\u3058\u3055\u3093\u3058" },
  { id: 94, name: "\u620C\u4EA5\u3068\u3053", en: "Inui Toko", work: "\u306B\u3058\u3055\u3093\u3058" },
  // エヴァンゲリオン
  { id: 100, name: "\u7DBE\u6CE2\u30EC\u30A4", en: "Rei Ayanami", work: "\u30A8\u30F4\u30A1\u30F3\u30B2\u30EA\u30AA\u30F3" },
  { id: 101, name: "\u30A2\u30B9\u30AB", en: "Asuka", work: "\u30A8\u30F4\u30A1\u30F3\u30B2\u30EA\u30AA\u30F3" },
  { id: 102, name: "\u771F\u5E0C\u6CE2\u30DE\u30EA", en: "Mari", work: "\u30A8\u30F4\u30A1\u30F3\u30B2\u30EA\u30AA\u30F3" },
  // リゼロ
  { id: 110, name: "\u30EC\u30E0", en: "Rem", work: "\u30EA\u30BC\u30ED" },
  { id: 111, name: "\u30E9\u30E0", en: "Ram", work: "\u30EA\u30BC\u30ED" },
  { id: 112, name: "\u30A8\u30DF\u30EA\u30A2", en: "Emilia", work: "\u30EA\u30BC\u30ED" },
  // このすば
  { id: 120, name: "\u30A2\u30AF\u30A2", en: "Aqua", work: "\u3053\u306E\u3059\u3070" },
  { id: 121, name: "\u3081\u3050\u307F\u3093", en: "Megumin", work: "\u3053\u306E\u3059\u3070" },
  { id: 122, name: "\u30C0\u30AF\u30CD\u30B9", en: "Darkness", work: "\u3053\u306E\u3059\u3070" },
  // SAO
  { id: 130, name: "\u30A2\u30B9\u30CA", en: "Asuna", work: "\u30BD\u30FC\u30C9\u30A2\u30FC\u30C8\u30AA\u30F3\u30E9\u30A4\u30F3" },
  { id: 131, name: "\u30B7\u30CE\u30F3", en: "Sinon", work: "\u30BD\u30FC\u30C9\u30A2\u30FC\u30C8\u30AA\u30F3\u30E9\u30A4\u30F3" },
  { id: 132, name: "\u30A2\u30EA\u30B9", en: "Alice", work: "\u30BD\u30FC\u30C9\u30A2\u30FC\u30C8\u30AA\u30F3\u30E9\u30A4\u30F3" },
  // 五等分の花嫁
  { id: 140, name: "\u4E2D\u91CE\u4E00\u82B1", en: "Ichika Nakano", work: "\u4E94\u7B49\u5206\u306E\u82B1\u5AC1" },
  { id: 141, name: "\u4E2D\u91CE\u4E8C\u4E43", en: "Nino Nakano", work: "\u4E94\u7B49\u5206\u306E\u82B1\u5AC1" },
  { id: 142, name: "\u4E2D\u91CE\u4E09\u7396", en: "Miku Nakano", work: "\u4E94\u7B49\u5206\u306E\u82B1\u5AC1" },
  { id: 143, name: "\u4E2D\u91CE\u56DB\u8449", en: "Yotsuba Nakano", work: "\u4E94\u7B49\u5206\u306E\u82B1\u5AC1" },
  { id: 144, name: "\u4E2D\u91CE\u4E94\u6708", en: "Itsuki Nakano", work: "\u4E94\u7B49\u5206\u306E\u82B1\u5AC1" },
  // NieR
  { id: 150, name: "2B", en: "2B", work: "NieR" },
  { id: 151, name: "A2", en: "A2", work: "NieR" },
  // ウマ娘
  { id: 160, name: "\u30B9\u30DA\u30B7\u30E3\u30EB\u30A6\u30A3\u30FC\u30AF", en: "Special Week", work: "\u30A6\u30DE\u5A18" },
  { id: 161, name: "\u30B5\u30A4\u30EC\u30F3\u30B9\u30B9\u30BA\u30AB", en: "Silence Suzuka", work: "\u30A6\u30DE\u5A18" },
  { id: 162, name: "\u30C8\u30A6\u30AB\u30A4\u30C6\u30A4\u30AA\u30FC", en: "Tokai Teio", work: "\u30A6\u30DE\u5A18" },
  { id: 163, name: "\u30B4\u30FC\u30EB\u30C9\u30B7\u30C3\u30D7", en: "Gold Ship", work: "\u30A6\u30DE\u5A18" },
  { id: 164, name: "\u30E9\u30A4\u30B9\u30B7\u30E3\u30EF\u30FC", en: "Rice Shower", work: "\u30A6\u30DE\u5A18" },
  // フリーレン
  { id: 170, name: "\u30D5\u30EA\u30FC\u30EC\u30F3", en: "Frieren", work: "\u30D5\u30EA\u30FC\u30EC\u30F3" },
  { id: 171, name: "\u30D5\u30A7\u30EB\u30F3", en: "Fern", work: "\u30D5\u30EA\u30FC\u30EC\u30F3" },
  // ぼっち・ざ・ろっく
  { id: 180, name: "\u5F8C\u85E4\u3072\u3068\u308A", en: "Hitori Gotoh", work: "\u307C\u3063\u3061\u30FB\u3056\u30FB\u308D\u3063\u304F" },
  { id: 181, name: "\u559C\u591A\u90C1\u4EE3", en: "Ikuyo Kita", work: "\u307C\u3063\u3061\u30FB\u3056\u30FB\u308D\u3063\u304F" },
  { id: 182, name: "\u5C71\u7530\u30EA\u30E7\u30A6", en: "Ryo Yamada", work: "\u307C\u3063\u3061\u30FB\u3056\u30FB\u308D\u3063\u304F" },
  // チェンソーマン
  { id: 190, name: "\u30DE\u30AD\u30DE", en: "Makima", work: "\u30C1\u30A7\u30F3\u30BD\u30FC\u30DE\u30F3" },
  { id: 191, name: "\u30D1\u30EF\u30FC", en: "Power", work: "\u30C1\u30A7\u30F3\u30BD\u30FC\u30DE\u30F3" },
  { id: 192, name: "\u59EB\u91CE", en: "Himeno", work: "\u30C1\u30A7\u30F3\u30BD\u30FC\u30DE\u30F3" },
  // 艦これ
  { id: 200, name: "\u5CF6\u98A8", en: "Shimakaze", work: "\u8266\u968A\u3053\u308C\u304F\u3057\u3087\u3093" },
  { id: 201, name: "\u9E7F\u5CF6", en: "Kashima", work: "\u8266\u968A\u3053\u308C\u304F\u3057\u3087\u3093" },
  { id: 202, name: "\u5927\u548C", en: "Yamato", work: "\u8266\u968A\u3053\u308C\u304F\u3057\u3087\u3093" },
  { id: 203, name: "\u91D1\u525B", en: "Kongou", work: "\u8266\u968A\u3053\u308C\u304F\u3057\u3087\u3093" },
  // アズールレーン
  { id: 210, name: "\u30A8\u30F3\u30BF\u30FC\u30D7\u30E9\u30A4\u30BA", en: "Enterprise", work: "\u30A2\u30BA\u30FC\u30EB\u30EC\u30FC\u30F3" },
  { id: 211, name: "\u30D9\u30EB\u30D5\u30A1\u30B9\u30C8", en: "Belfast", work: "\u30A2\u30BA\u30FC\u30EB\u30EC\u30FC\u30F3" },
  { id: 212, name: "\u611B\u5B95", en: "Atago", work: "\u30A2\u30BA\u30FC\u30EB\u30EC\u30FC\u30F3" },
  { id: 213, name: "\u9AD8\u96C4", en: "Takao", work: "\u30A2\u30BA\u30FC\u30EB\u30EC\u30FC\u30F3" },
  // 東方
  { id: 220, name: "\u970A\u5922", en: "Reimu", work: "\u6771\u65B9Project" },
  { id: 221, name: "\u9B54\u7406\u6C99", en: "Marisa", work: "\u6771\u65B9Project" },
  { id: 222, name: "\u54B2\u591C", en: "Sakuya", work: "\u6771\u65B9Project" },
  { id: 223, name: "\u30EC\u30DF\u30EA\u30A2", en: "Remilia", work: "\u6771\u65B9Project" },
  { id: 224, name: "\u30D5\u30E9\u30F3\u30C9\u30FC\u30EB", en: "Flandre", work: "\u6771\u65B9Project" }
];
var MANGA_AUTHORS = [
  // 人気同人作家・漫画家
  { id: 1, name: "\u751A\u516D", romaji: "Jinroku" },
  { id: 2, name: "\u3042\u3055\u304E\u9F8D", romaji: "Asagi Ryu" },
  { id: 3, name: "\u304D\u306E\u3053\u306E\u307F", romaji: "Kinoko no Mi" },
  { id: 4, name: "\u7121\u9053\u53E1\u667A", romaji: "Mudo Eichi" },
  { id: 5, name: "\u5E2B\u8D70\u306E\u7FC1", romaji: "Shiwasu no Okina" },
  { id: 6, name: "\u3042\u3089\u304F\u308C", romaji: "Arakure" },
  { id: 7, name: "\u307E\u3050\u308D\u5E1D\u570B", romaji: "Maguro Teikoku" },
  { id: 8, name: "\u671D\u51EA", romaji: "Asanagi" },
  { id: 9, name: "\u96E8\u862D", romaji: "Uran" },
  { id: 10, name: "\u9CF4\u5B50\u30CF\u30CA\u30CF\u30EB", romaji: "Naruko Hanaharu" },
  { id: 11, name: "Fue", romaji: "Fue" },
  { id: 12, name: "\u5982\u6708\u7FA4\u771F", romaji: "Kisaragi Gunma" },
  { id: 13, name: "\u4E0A\u7530\u88D5", romaji: "Ueda Yuu" },
  { id: 14, name: "\u514B\u30FB\u4E9C\u6A39", romaji: "Katsu Aki" },
  { id: 15, name: "\u96DB\u539F\u3048\u307F", romaji: "Hinahara Emi" },
  { id: 16, name: "\u3059\u3081\u3089\u304E\u7425\u73C0", romaji: "Sumeragi Kohaku" },
  { id: 17, name: "\u307C\u3063\u3057\u3043", romaji: "Bosshi" },
  { id: 18, name: "\u9B3C\u6708\u3042\u308B\u3061\u3085", romaji: "Kizuki Aruchu" },
  { id: 19, name: "\u30C7\u30A3\u30B9\u30AF\u30EC\u30B9", romaji: "Diskless" },
  { id: 20, name: "\u6708\u91CE\u5B9A\u898F", romaji: "Tsukino Jogi" },
  { id: 21, name: "\u30A8\u30EC\u30AF\u30C8\u3055\u308F\u308B", romaji: "Erect Sawaru" },
  { id: 22, name: "\u3066\u308A\u3066\u308A\u304A", romaji: "Teriterio" },
  { id: 23, name: "Type.90", romaji: "Type.90" },
  { id: 24, name: "\u30B7\u30AA\u30ED\u30AF", romaji: "Shioroku" },
  { id: 25, name: "\u5DE6\u30AB\u30B2\u30C8\u30E9", romaji: "Hidari Kagetora" },
  { id: 26, name: "\u3055\u3044\u3060\u4E00\u660E", romaji: "Saida Kazuaki" },
  { id: 27, name: "\u307F\u3061\u304D\u3093\u3050", romaji: "Michiking" },
  { id: 28, name: "EB110SS", romaji: "EB110SS" },
  { id: 29, name: "\u30B8\u30E7\u30F3\u30FBK\u30FB\u30DA\u30FC\u592A", romaji: "John K Peta" },
  { id: 30, name: "\u8981\u30DE\u30B8\u30E5\u30ED", romaji: "Kaname Majuro" },
  { id: 31, name: "PI\u30A8\u30ED", romaji: "PI Ero" },
  { id: 32, name: "\u307B\u3063\u3051\u3046\u308B\u3075", romaji: "Hokke Wolf" },
  { id: 33, name: "\u7D19\u9B5A\u4E38", romaji: "Shimimaru" },
  { id: 34, name: "\u307F\u3055\u304A\u304B", romaji: "Misaoka" },
  { id: 35, name: "\u5929\u91CE\u96E8\u4E43", romaji: "Amano Ameno" },
  { id: 36, name: "\u3084\u306A\u304C\u308F\u7406\u592E", romaji: "Yanagawa Rio" },
  { id: 37, name: "\u77F3\u6075", romaji: "Ishikei" },
  { id: 38, name: "\u4E95\u4E0A\u3088\u3057\u3072\u3055", romaji: "Inoue Yoshihisa" },
  { id: 39, name: "\u306D\u3053\u307E\u305F\u306A\u304A\u307F", romaji: "Nekomata Naomi" },
  { id: 40, name: "\u72AC", romaji: "Inu" },
  { id: 41, name: "\u304A\u304B\u3086\u3055\u3093", romaji: "Okayu san" },
  { id: 42, name: "\u516B\u6708\u85AB", romaji: "Hachigatsu Kaoru" },
  { id: 43, name: "\u6B66\u7530\u5F18\u5149", romaji: "Takeda Hiromitsu" },
  { id: 44, name: "\u3042\u304D\u3084\u307E\u3051\u3093\u305F", romaji: "Akiyama Kenta" },
  { id: 45, name: "\u306A\u3071\u305F", romaji: "Napata" },
  { id: 46, name: "\u3084\u306A\u304E", romaji: "Yanagi" },
  { id: 47, name: "\u304D\u3044", romaji: "Kii" },
  { id: 48, name: "\u4F0A\u85E4\u30A8\u30A4\u30C8", romaji: "Ito Eight" },
  { id: 49, name: "\u3075\u3041\u3093\u3057", romaji: "Fancy" },
  { id: 50, name: "\u3081\u3044\u304B", romaji: "Meika" },
  { id: 51, name: "\u30AA\u30AF\u30E2\u30C8\u60A0\u592A", romaji: "Okumoto Yuta" },
  { id: 52, name: "\u304A\u3058\u3087", romaji: "Ojo" },
  { id: 53, name: "SINK", romaji: "SINK" },
  { id: 54, name: "\u3046\u3055\u304F\u3093", romaji: "Usakun" },
  { id: 55, name: "\u3042\u304D\u306E\u305D\u3089", romaji: "Akino Sora" },
  { id: 56, name: "\u305F\u307E\u3061\u3086\u304D", romaji: "Tamachi Yuki" },
  { id: 57, name: "\u5343\u8981\u3088\u3086\u3061", romaji: "Chiyo Yoyuchi" },
  { id: 58, name: "\u771F\u73E0\u8C9D", romaji: "Shinjukai" },
  { id: 59, name: "\u53F2\u9B3C\u5320\u4EBA", romaji: "Shiki Takuto" },
  { id: 60, name: "40\u539F", romaji: "40hara" }
];
var ADULT_SITES = [
  // === 動画サイト ===
  {
    id: 1,
    name: "FANZA",
    description: "DMM\u904B\u55B6\u306E\u56FD\u5185\u6700\u5927\u7D1A\u30A2\u30C0\u30EB\u30C8\u52D5\u753B\u30B5\u30A4\u30C8",
    homeUrl: "https://www.dmm.co.jp/digital/videoa/",
    searchUrl: "https://www.dmm.co.jp/digital/videoa/-/list/search/=/?searchstr=${search}",
    type: "video"
  },
  {
    id: 2,
    name: "Funs",
    description: "\u7121\u6599\u52D5\u753B\u30B5\u30A4\u30C8",
    homeUrl: "https://myfans.jp/",
    searchUrl: "https://myfans.jp/s?keyword=${search}",
    type: "video"
  },
  {
    id: 3,
    name: "SpankBang",
    description: "\u6D77\u5916\u7121\u6599\u52D5\u753B\u30B5\u30A4\u30C8",
    homeUrl: "https://spankbang.com/",
    searchUrl: "https://spankbang.com/s/${search}/",
    type: "video",
    useEnglish: true
  },
  {
    id: 4,
    name: "Pornhub",
    description: "\u4E16\u754C\u6700\u5927\u7D1A\u306E\u52D5\u753B\u30B5\u30A4\u30C8",
    homeUrl: "https://www.pornhub.com/",
    searchUrl: "https://www.pornhub.com/video/search?search=${search}",
    type: "video",
    useEnglish: true
  },
  {
    id: 5,
    name: "Tktube",
    description: "\u7121\u6599\u52D5\u753B\u30B5\u30A4\u30C8",
    homeUrl: "https://tktube.com/",
    searchUrl: "https://tktube.com/search/${search}/",
    type: "video"
  },
  {
    id: 6,
    name: "Njav.tv",
    description: "\u7121\u6599JAV\u52D5\u753B\u30B5\u30A4\u30C8",
    homeUrl: "https://njavtv.com/",
    searchUrl: "https://njavtv.com/ja/search/${search}",
    type: "video"
  },
  {
    id: 7,
    name: "XVIDEOS",
    description: "\u4E16\u754C\u6700\u5927\u7D1A\u306E\u7121\u6599\u52D5\u753B\u30B5\u30A4\u30C8",
    homeUrl: "https://www.xvideos.com/",
    searchUrl: "https://www.xvideos.com/?k=${search}",
    type: "video",
    useEnglish: true
  },
  {
    id: 8,
    name: "xHamster",
    description: "\u6D77\u5916\u7121\u6599\u52D5\u753B\u30B5\u30A4\u30C8",
    homeUrl: "https://xhamster.com/",
    searchUrl: "https://xhamster.com/search/${search}",
    type: "video",
    useEnglish: true
  },
  {
    id: 9,
    name: "JavBangers",
    description: "\u7121\u6599JAV\u52D5\u753B\u30B5\u30A4\u30C8",
    homeUrl: "https://javbangers.com/",
    searchUrl: "https://javbangers.com/search/${search}/",
    type: "video"
  },
  {
    id: 10,
    name: "missAV",
    description: "\u7121\u6599JAV\u52D5\u753B\u30B5\u30A4\u30C8",
    homeUrl: "https://missav.com/",
    searchUrl: "https://missav.com/search/${search}",
    type: "video"
  },
  {
    id: 11,
    name: "Supjav",
    description: "\u7121\u6599JAV\u52D5\u753B\u30B5\u30A4\u30C8",
    homeUrl: "https://supjav.com/",
    searchUrl: "https://supjav.com/?s=${search}",
    type: "video"
  },
  {
    id: 12,
    name: "Jable",
    description: "\u7121\u6599JAV\u52D5\u753B\u30B5\u30A4\u30C8",
    homeUrl: "https://jable.tv/",
    searchUrl: "https://jable.tv/search/${search}/",
    type: "video"
  },
  // === 漫画サイト ===
  {
    id: 20,
    name: "\u540C\u4EBA\u30A2\u30F3\u30C6\u30CA",
    description: "\u540C\u4EBA\u4F5C\u54C1\u307E\u3068\u3081\u30B5\u30A4\u30C8",
    homeUrl: "https://doujinantena.top/",
    searchUrl: "https://doujinantena.top/?s=${search}",
    type: "manga"
  },
  {
    id: 21,
    name: "\u30A8\u30ED\u30DE\u30F3\u30AC\u30DD\u30F3",
    description: "\u7121\u6599\u30A8\u30ED\u6F2B\u753B\u30B5\u30A4\u30C8",
    homeUrl: "https://eromanga-pon.com/",
    searchUrl: "https://eromanga-pon.com/?s=${search}",
    type: "manga"
  },
  {
    id: 22,
    name: "\u540C\u4EBA\u306E\u68EE",
    description: "\u540C\u4EBA\u4F5C\u54C1\u307E\u3068\u3081\u30B5\u30A4\u30C8",
    homeUrl: "https://doujinnomori.com/",
    searchUrl: "https://doujinnomori.com/comics/free-search?type=&id=&keyword=${search}",
    type: "manga"
  },
  {
    id: 23,
    name: "\u30A8\u30ED\u6F2B\u753B\u30E9\u30A4\u30D5",
    description: "\u7121\u6599\u30A8\u30ED\u6F2B\u753B\u30B5\u30A4\u30C8",
    homeUrl: "https://eromanga-life.com/",
    searchUrl: "https://eromanga-life.com/?s=${search}",
    type: "manga"
  },
  {
    id: 24,
    name: "\u30A8\u30ED\u30DE\u30F3\u30AC\u5CF6",
    description: "\u7121\u6599\u30A8\u30ED\u6F2B\u753B\u30B5\u30A4\u30C8",
    homeUrl: "https://eromanga-island.com/",
    searchUrl: "https://eromanga-island.com/?s=${search}",
    type: "manga"
  },
  {
    id: 25,
    name: "\u30A8\u30ED\u540C\u4EBA\u8A8C\u30EF\u30FC\u30EB\u30C9",
    description: "\u540C\u4EBA\u8A8C\u307E\u3068\u3081\u30B5\u30A4\u30C8",
    homeUrl: "https://erodoujinshi-world.net/",
    searchUrl: "https://erodoujinshi-world.net/?s=${search}",
    type: "manga"
  },
  {
    id: 26,
    name: "\u306B\u3058\u30A8\u30ED\u307E\u3068\u3081",
    description: "\u4E8C\u6B21\u30A8\u30ED\u307E\u3068\u3081\u30B5\u30A4\u30C8",
    homeUrl: "https://nijiero-ch.com/",
    searchUrl: "https://nijiero-ch.com/?s=${search}",
    type: "manga"
  },
  {
    id: 27,
    name: "\u30A8\u30ED\u30B3\u30DF\u30C3\u30AF\u30B9",
    description: "\u7121\u6599\u30A8\u30ED\u6F2B\u753B\u30B5\u30A4\u30C8",
    homeUrl: "https://ero-comics.com/",
    searchUrl: "https://ero-comics.com/?s=${search}",
    type: "manga"
  }
];

// src/templates/adult.js
init_checked_fetch();
init_modules_watch_stub();
function getCommonStyles() {
  return `
    * {
      box-sizing: border-box;
    }
    body {
      font-family: sans-serif;
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
      background-color: #f5f5f5;
    }
    .container {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 20px;
    }
    h1 {
      color: #333;
      text-align: center;
      margin-bottom: 10px;
    }
    .nav-button {
      display: inline-block;
      padding: 16px 32px;
      background-color: #00b900;
      color: white;
      text-decoration: none;
      border-radius: 8px;
      font-size: 18px;
      font-weight: bold;
      text-align: center;
      min-width: 200px;
      transition: background-color 0.2s;
    }
    .nav-button:hover {
      background-color: #009900;
    }
    .back-link {
      display: inline-block;
      padding: 8px 16px;
      color: #00b900;
      text-decoration: none;
      font-size: 14px;
    }
    .back-link:hover {
      text-decoration: underline;
    }
    .search-box {
      width: 100%;
      max-width: 500px;
      display: flex;
      gap: 10px;
      margin-bottom: 10px;
    }
    .search-input {
      flex: 1;
      padding: 12px 16px;
      border: 2px solid #ddd;
      border-radius: 8px;
      font-size: 16px;
    }
    .search-input:focus {
      outline: none;
      border-color: #00b900;
    }
    .search-button {
      padding: 12px 24px;
      background-color: #00b900;
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 16px;
      cursor: pointer;
    }
    .search-button:hover {
      background-color: #009900;
    }
    .search-result {
      width: 100%;
      max-width: 600px;
      background-color: white;
      border-radius: 8px;
      padding: 20px;
      margin-bottom: 20px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      display: none;
    }
    .search-result.active {
      display: block;
    }
    .search-result-title {
      font-size: 18px;
      font-weight: bold;
      margin-bottom: 15px;
      color: #333;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .search-result-section {
      margin-bottom: 15px;
    }
    .search-result-section-title {
      font-size: 14px;
      font-weight: bold;
      color: #666;
      margin-bottom: 8px;
    }
    .tab-buttons {
      display: flex;
      gap: 10px;
      margin-bottom: 15px;
      flex-wrap: wrap;
      justify-content: center;
    }
    .tab-btn {
      padding: 10px 20px;
      border: 2px solid #00b900;
      background-color: white;
      color: #00b900;
      border-radius: 8px;
      cursor: pointer;
      font-size: 14px;
      font-weight: bold;
      transition: all 0.2s;
    }
    .tab-btn.active {
      background-color: #00b900;
      color: white;
    }
    .tab-btn:hover {
      background-color: #00b900;
      color: white;
    }
    .tab-content {
      display: none;
      width: 100%;
    }
    .tab-content.active {
      display: block;
    }
    .filter-buttons {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      justify-content: center;
      margin-bottom: 10px;
    }
    .filter-btn {
      padding: 8px 16px;
      border: 2px solid #00b900;
      background-color: white;
      color: #00b900;
      border-radius: 20px;
      cursor: pointer;
      font-size: 13px;
      transition: all 0.2s;
    }
    .filter-btn.active {
      background-color: #00b900;
      color: white;
    }
    .filter-btn:hover {
      background-color: #00b900;
      color: white;
    }
    .category-section {
      width: 100%;
      max-width: 600px;
      margin-bottom: 10px;
    }
    .category-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 16px;
      font-weight: bold;
      color: #333;
      padding: 12px 15px;
      background-color: white;
      border-radius: 8px;
      cursor: pointer;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
      transition: all 0.2s;
    }
    .category-header:hover {
      background-color: #f0f0f0;
    }
    .category-header.active {
      background-color: #00b900;
      color: white;
      border-radius: 8px 8px 0 0;
    }
    .category-arrow {
      transition: transform 0.2s;
    }
    .category-header.active .category-arrow {
      transform: rotate(180deg);
    }
    .category-content {
      display: none;
      background-color: white;
      padding: 15px;
      border-radius: 0 0 8px 8px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    }
    .category-content.active {
      display: block;
    }
    .category-title {
      font-size: 16px;
      font-weight: bold;
      color: #333;
      padding: 10px 0;
      border-bottom: 2px solid #00b900;
      margin-bottom: 10px;
    }
    .keyword-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .keyword-chip {
      display: inline-block;
      padding: 8px 14px;
      background-color: white;
      border: 1px solid #ddd;
      border-radius: 20px;
      font-size: 14px;
      cursor: pointer;
      transition: all 0.2s;
    }
    .keyword-chip:hover {
      background-color: #00b900;
      color: white;
      border-color: #00b900;
    }
    .keyword-chip.selected {
      background-color: #00b900;
      color: white;
      border-color: #00b900;
    }
    .person-chip {
      display: inline-block;
      padding: 8px 14px;
      background-color: white;
      border: 1px solid #ddd;
      border-radius: 20px;
      font-size: 14px;
      cursor: pointer;
      transition: all 0.2s;
    }
    .person-chip:hover {
      background-color: #ff6b6b;
      color: white;
      border-color: #ff6b6b;
    }
    .person-chip.selected {
      background-color: #ff6b6b;
      color: white;
      border-color: #ff6b6b;
    }
    .person-section {
      width: 100%;
      max-width: 600px;
      margin-bottom: 20px;
    }
    .person-title {
      font-size: 16px;
      font-weight: bold;
      color: #333;
      padding: 10px 0;
      border-bottom: 2px solid #ff6b6b;
      margin-bottom: 10px;
    }
    .keyword-accordion {
      width: 100%;
      background-color: white;
      border-radius: 8px;
      padding: 15px;
      margin-top: 10px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      display: none;
    }
    .keyword-accordion.active {
      display: block;
    }
    .keyword-accordion-title {
      font-size: 16px;
      font-weight: bold;
      margin-bottom: 12px;
      color: #333;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .keyword-accordion-section {
      margin-bottom: 12px;
    }
    .keyword-accordion-section-title {
      font-size: 13px;
      font-weight: bold;
      color: #666;
      margin-bottom: 6px;
    }
    .site-link {
      display: block;
      padding: 10px 12px;
      margin: 5px 0;
      background-color: #f0f0f0;
      color: #333;
      text-decoration: none;
      border-radius: 6px;
      font-size: 14px;
    }
    .site-link:hover {
      background-color: #00b900;
      color: white;
    }
    .site-link-en {
      color: #666;
      font-size: 12px;
    }
    .type-badge {
      display: inline-block;
      padding: 2px 8px;
      border-radius: 10px;
      font-size: 11px;
      margin-left: 6px;
    }
    .type-video {
      background-color: #e3f2fd;
      color: #1976d2;
    }
    .type-manga {
      background-color: #fce4ec;
      color: #c2185b;
    }
    .section-title {
      width: 100%;
      max-width: 600px;
      font-size: 20px;
      font-weight: bold;
      color: #333;
      margin: 20px 0 10px;
      padding-bottom: 10px;
      border-bottom: 2px solid #00b900;
    }
    .card-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 15px;
      width: 100%;
      max-width: 600px;
    }
    .site-card {
      display: block;
      background-color: white;
      border-radius: 8px;
      padding: 16px;
      text-decoration: none;
      color: inherit;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .site-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
    }
    .site-card-name {
      font-weight: bold;
      font-size: 16px;
      color: #00b900;
      margin-bottom: 8px;
    }
    .site-card-desc {
      font-size: 13px;
      color: #666;
    }
    .close-btn {
      background: none;
      border: none;
      font-size: 18px;
      cursor: pointer;
      color: #999;
      padding: 0;
    }
    .close-btn:hover {
      color: #333;
    }
    @media (max-width: 480px) {
      .nav-button {
        width: 100%;
        max-width: 280px;
      }
      .filter-btn {
        padding: 6px 12px;
        font-size: 12px;
      }
      .search-box {
        flex-direction: column;
      }
      .search-button {
        width: 100%;
      }
      .tab-btn {
        padding: 8px 16px;
        font-size: 13px;
      }
    }
  `;
}
__name(getCommonStyles, "getCommonStyles");
function createAdultTopPage() {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>Ero-Hub</title>
        <style>
          ${getCommonStyles()}
        </style>
      </head>
      <body>
        <div class="container">
          <h1>Ero-Hub</h1>
          <a href="/adult/keywords" class="nav-button">\u691C\u7D22\u30EF\u30FC\u30C9\u4E00\u89A7</a>
          <a href="/adult/sites" class="nav-button">\u30B5\u30A4\u30C8\u4E00\u89A7</a>
        </div>
      </body>
    </html>
  `;
}
__name(createAdultTopPage, "createAdultTopPage");
function createKeywordsPage(keywords, sites, performers, authors, works = [], characters = []) {
  const categories = [
    { id: "appearance", name: "\u5BB9\u59FF" },
    { id: "position", name: "\u4F53\u4F4D" },
    { id: "play", name: "\u30D7\u30EC\u30A4\u30B9\u30BF\u30A4\u30EB" },
    { id: "oral", name: "\u30AA\u30FC\u30E9\u30EB" },
    { id: "movie", name: "\u30E0\u30FC\u30D3\u30FC\u30B9\u30BF\u30A4\u30EB" },
    { id: "costume", name: "\u30B3\u30B9\u30C1\u30E5\u30FC\u30E0" },
    { id: "situation", name: "\u30B7\u30C1\u30E5\u30A8\u30FC\u30B7\u30E7\u30F3" },
    { id: "location", name: "\u30ED\u30B1\u30FC\u30B7\u30E7\u30F3" },
    { id: "body", name: "\u8EAB\u4F53" },
    { id: "genre", name: "\u30B8\u30E3\u30F3\u30EB" },
    { id: "fetish", name: "\u30D5\u30A7\u30C6\u30A3\u30C3\u30B7\u30E5" },
    { id: "age", name: "\u5E74\u4EE3" },
    { id: "relationship", name: "\u95A2\u4FC2\u6027" },
    { id: "nationality", name: "\u56FD\u7C4D\u30FB\u4EBA\u7A2E" },
    { id: "tools", name: "\u5668\u5177\u30FB\u9053\u5177" },
    { id: "other", name: "\u305D\u306E\u4ED6" }
  ];
  const videoSites = sites.filter((s) => s.type === "video");
  const mangaSites = sites.filter((s) => s.type === "manga");
  const categorySectionsHtml = categories.map((category) => {
    const categoryKeywords = keywords.filter((k) => k.category === category.id);
    if (categoryKeywords.length === 0) return "";
    const keywordsHtml = categoryKeywords.map((keyword) => {
      const typeBadgeClass = keyword.type === "video" ? "type-video" : "type-manga";
      const typeLabel = keyword.type === "video" ? "\u52D5\u753B" : "\u6F2B\u753B";
      return `
        <span class="keyword-chip"
              data-type="${keyword.type}"
              data-ja="${keyword.ja}"
              data-en="${keyword.en}"
              data-category="${category.id}"
              onclick="selectKeyword(this)">
          ${keyword.ja}
          <span class="type-badge ${typeBadgeClass}">${typeLabel}</span>
        </span>
      `;
    }).join("");
    return `
      <div class="category-section" data-category="${category.id}">
        <div class="category-header" onclick="toggleCategory('${category.id}')">
          <span>${category.name}\uFF08${categoryKeywords.length}\u4EF6\uFF09</span>
          <span class="category-arrow">\u25BC</span>
        </div>
        <div class="category-content" id="category-content-${category.id}">
          <div class="keyword-grid">
            ${keywordsHtml}
          </div>
          <div class="keyword-accordion" id="accordion-${category.id}"></div>
        </div>
      </div>
    `;
  }).join("");
  const workCategories = [
    { id: "anime", name: "\u30A2\u30CB\u30E1" },
    { id: "game", name: "\u30B2\u30FC\u30E0" },
    { id: "vtuber", name: "VTuber" }
  ];
  const worksSectionsHtml = workCategories.map((cat) => {
    const catWorks = works.filter((w) => w.category === cat.id);
    if (catWorks.length === 0) return "";
    const worksHtml = catWorks.map((w) => `
      <span class="person-chip"
            data-name="${w.name}"
            data-en="${w.en || ""}"
            data-type="work"
            onclick="selectWork(this)">
        ${w.name}
      </span>
    `).join("");
    return `
      <div class="category-section">
        <div class="category-header" onclick="toggleWorkCategory('${cat.id}')">
          <span>${cat.name}\uFF08${catWorks.length}\u4EF6\uFF09</span>
          <span class="category-arrow">\u25BC</span>
        </div>
        <div class="category-content" id="work-category-${cat.id}">
          <div class="keyword-grid">
            ${worksHtml}
          </div>
          <div class="keyword-accordion" id="accordion-work-${cat.id}"></div>
        </div>
      </div>
    `;
  }).join("");
  const charWorkNames = [...new Set(characters.map((c) => c.work))];
  const charactersSectionsHtml = charWorkNames.map((workName, index) => {
    const workChars = characters.filter((c) => c.work === workName);
    const charsHtml = workChars.map((c) => `
      <span class="person-chip"
            data-name="${c.name}"
            data-en="${c.en || ""}"
            data-work="${c.work}"
            data-type="character"
            onclick="selectCharacter(this)">
        ${c.name}
      </span>
    `).join("");
    const safeWorkId = "char_" + index;
    return `
      <div class="category-section">
        <div class="category-header" onclick="toggleCharCategory('${safeWorkId}')">
          <span>${workName}\uFF08${workChars.length}\u4EF6\uFF09</span>
          <span class="category-arrow">\u25BC</span>
        </div>
        <div class="category-content" id="char-category-${safeWorkId}">
          <div class="keyword-grid">
            ${charsHtml}
          </div>
          <div class="keyword-accordion" id="accordion-char-${safeWorkId}"></div>
        </div>
      </div>
    `;
  }).join("");
  const performersHtml = performers.map((p) => `
    <span class="person-chip"
          data-name="${p.name}"
          data-romaji="${p.romaji}"
          data-type="performer"
          onclick="selectPerson(this, 'video')">
      ${p.name}
    </span>
  `).join("");
  const authorsHtml = authors.map((a) => `
    <span class="person-chip"
          data-name="${a.name}"
          data-romaji="${a.romaji}"
          data-type="author"
          onclick="selectPerson(this, 'manga')">
      ${a.name}
    </span>
  `).join("");
  const sitesJson = JSON.stringify({ video: videoSites, manga: mangaSites });
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>\u691C\u7D22\u30EF\u30FC\u30C9\u4E00\u89A7 - Ero-Hub</title>
        <style>
          ${getCommonStyles()}
        </style>
      </head>
      <body>
        <div class="container">
          <a href="/adult" class="back-link">\u2190 \u623B\u308B</a>
          <h1>Ero-Hub</h1>

          <div class="search-box">
            <input type="text" class="search-input" id="searchInput" placeholder="\u691C\u7D22\u30EF\u30FC\u30C9\u3092\u5165\u529B...">
            <button class="search-button" onclick="searchKeyword()">\u691C\u7D22</button>
          </div>

          <div class="search-result" id="searchResult">
            <div class="search-result-title">
              <span id="searchResultTitle"></span>
              <button class="close-btn" onclick="closeSearchResult()">\xD7</button>
            </div>
            <div class="search-result-section">
              <div class="search-result-section-title">\u52D5\u753B\u30B5\u30A4\u30C8\u3067\u691C\u7D22</div>
              <div id="videoLinks"></div>
            </div>
            <div class="search-result-section">
              <div class="search-result-section-title">\u6F2B\u753B\u30B5\u30A4\u30C8\u3067\u691C\u7D22</div>
              <div id="mangaLinks"></div>
            </div>
          </div>

          <div class="tab-buttons">
            <button class="tab-btn active" data-tab="keywords" onclick="switchTab('keywords')">\u30AD\u30FC\u30EF\u30FC\u30C9</button>
            <button class="tab-btn" data-tab="performers" onclick="switchTab('performers')">AV\u5973\u512A</button>
            <button class="tab-btn" data-tab="authors" onclick="switchTab('authors')">\u4F5C\u8005</button>
            <button class="tab-btn" data-tab="works" onclick="switchTab('works')">\u4F5C\u54C1\u540D</button>
            <button class="tab-btn" data-tab="characters" onclick="switchTab('characters')">\u30AD\u30E3\u30E9\u30AF\u30BF\u30FC</button>
          </div>

          <!-- \u30AD\u30FC\u30EF\u30FC\u30C9\u30BF\u30D6 -->
          <div class="tab-content active" id="tab-keywords">
            <div class="filter-buttons">
              <button class="filter-btn active" data-filter="all" onclick="filterKeywords('all')">\u5168\u3066</button>
              <button class="filter-btn" data-filter="video" onclick="filterKeywords('video')">\u52D5\u753B</button>
              <button class="filter-btn" data-filter="manga" onclick="filterKeywords('manga')">\u6F2B\u753B</button>
            </div>
            ${categorySectionsHtml}
          </div>

          <!-- AV\u5973\u512A\u30BF\u30D6 -->
          <div class="tab-content" id="tab-performers">
            <div class="person-section">
              <div class="person-title">AV\u5973\u512A\u4E00\u89A7\uFF08${performers.length}\u540D\uFF09</div>
              <div class="keyword-grid">
                ${performersHtml}
              </div>
              <div class="keyword-accordion" id="accordion-performers"></div>
            </div>
          </div>

          <!-- \u4F5C\u8005\u30BF\u30D6 -->
          <div class="tab-content" id="tab-authors">
            <div class="person-section">
              <div class="person-title">\u6F2B\u753B\u5BB6\u30FB\u540C\u4EBA\u4F5C\u5BB6\u4E00\u89A7\uFF08${authors.length}\u540D\uFF09</div>
              <div class="keyword-grid">
                ${authorsHtml}
              </div>
              <div class="keyword-accordion" id="accordion-authors"></div>
            </div>
          </div>

          <!-- \u4F5C\u54C1\u540D\u30BF\u30D6 -->
          <div class="tab-content" id="tab-works">
            ${worksSectionsHtml}
          </div>

          <!-- \u30AD\u30E3\u30E9\u30AF\u30BF\u30FC\u30BF\u30D6 -->
          <div class="tab-content" id="tab-characters">
            ${charactersSectionsHtml}
          </div>
        </div>

        <script>
          const sites = ${sitesJson};

          // \u30AB\u30C6\u30B4\u30EA\u30A2\u30B3\u30FC\u30C7\u30A3\u30AA\u30F3\u306E\u30C8\u30B0\u30EB
          function toggleCategory(categoryId) {
            const header = document.querySelector('.category-section[data-category="' + categoryId + '"] .category-header');
            const content = document.getElementById('category-content-' + categoryId);
            header.classList.toggle('active');
            content.classList.toggle('active');
          }

          function toggleWorkCategory(categoryId) {
            const content = document.getElementById('work-category-' + categoryId);
            const header = content.previousElementSibling;
            header.classList.toggle('active');
            content.classList.toggle('active');
          }

          function toggleCharCategory(workId) {
            const content = document.getElementById('char-category-' + workId);
            const header = content.previousElementSibling;
            header.classList.toggle('active');
            content.classList.toggle('active');
          }

          function switchTab(tabName) {
            // \u30BF\u30D6\u30DC\u30BF\u30F3\u306E\u5207\u308A\u66FF\u3048
            document.querySelectorAll('.tab-btn').forEach(btn => {
              btn.classList.remove('active');
              if (btn.dataset.tab === tabName) {
                btn.classList.add('active');
              }
            });

            // \u30BF\u30D6\u30B3\u30F3\u30C6\u30F3\u30C4\u306E\u5207\u308A\u66FF\u3048
            document.querySelectorAll('.tab-content').forEach(content => {
              content.classList.remove('active');
            });
            document.getElementById('tab-' + tabName).classList.add('active');

            // \u30A2\u30B3\u30FC\u30C7\u30A3\u30AA\u30F3\u3092\u9589\u3058\u308B
            closeAllAccordions();
          }

          function closeAllAccordions() {
            document.querySelectorAll('.keyword-accordion').forEach(acc => {
              acc.classList.remove('active');
              acc.innerHTML = '';
            });
            document.querySelectorAll('.keyword-chip.selected, .person-chip.selected').forEach(c => c.classList.remove('selected'));
          }

          function generateSiteLinks(keyword, keywordEn, siteList, showEnglish) {
            let html = '';
            siteList.forEach(site => {
              const url = site.searchUrl.replace('\${search}', encodeURIComponent(keyword));
              html += '<a href="' + url + '" target="_blank" class="site-link">' + site.name + '</a>';

              if (showEnglish && site.useEnglish && keywordEn) {
                const urlEn = site.searchUrl.replace('\${search}', encodeURIComponent(keywordEn));
                html += '<a href="' + urlEn + '" target="_blank" class="site-link site-link-en">' + site.name + '\uFF08\u82F1\u8A9E\u3067\u691C\u7D22\uFF09</a>';
              }
            });
            return html;
          }

          function searchKeyword() {
            const input = document.getElementById('searchInput').value.trim();
            if (!input) return;

            closeAllAccordions();
            showSearchResult(input);
          }

          document.getElementById('searchInput').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
              searchKeyword();
            }
          });

          function showSearchResult(keyword) {
            const panel = document.getElementById('searchResult');
            document.getElementById('searchResultTitle').textContent = '\u300C' + keyword + '\u300D\u3067\u691C\u7D22';

            document.getElementById('videoLinks').innerHTML = generateSiteLinks(keyword, null, sites.video, false);
            document.getElementById('mangaLinks').innerHTML = generateSiteLinks(keyword, null, sites.manga, false);

            panel.classList.add('active');
          }

          function closeSearchResult() {
            document.getElementById('searchResult').classList.remove('active');
          }

          function selectKeyword(chip) {
            const ja = chip.dataset.ja;
            const en = chip.dataset.en;
            const type = chip.dataset.type;
            const categoryId = chip.dataset.category;

            closeSearchResult();
            closeAllAccordions();

            chip.classList.add('selected');

            const accordion = document.getElementById('accordion-' + categoryId);

            let html = '<div class="keyword-accordion-title"><span>\u300C' + ja + '\u300D\u3067\u691C\u7D22</span><button class="close-btn" onclick="closeAccordion(\\''+categoryId+'\\')">\xD7</button></div>';

            html += '<div class="keyword-accordion-section"><div class="keyword-accordion-section-title">\u52D5\u753B\u30B5\u30A4\u30C8</div>';
            html += generateSiteLinks(ja, en, sites.video, true);
            html += '</div>';

            html += '<div class="keyword-accordion-section"><div class="keyword-accordion-section-title">\u6F2B\u753B\u30B5\u30A4\u30C8</div>';
            html += generateSiteLinks(ja, en, sites.manga, true);
            html += '</div>';

            accordion.innerHTML = html;
            accordion.classList.add('active');
          }

          function selectPerson(chip, type) {
            const name = chip.dataset.name;
            const romaji = chip.dataset.romaji;
            const personType = chip.dataset.type;

            closeSearchResult();
            closeAllAccordions();

            chip.classList.add('selected');

            const accordionId = personType === 'performer' ? 'accordion-performers' : 'accordion-authors';
            const accordion = document.getElementById(accordionId);

            let html = '<div class="keyword-accordion-title"><span>\u300C' + name + '\u300D\u3067\u691C\u7D22</span><button class="close-btn" onclick="closePersonAccordion(\\''+personType+'\\')">\xD7</button></div>';

            if (type === 'video') {
              html += '<div class="keyword-accordion-section"><div class="keyword-accordion-section-title">\u52D5\u753B\u30B5\u30A4\u30C8</div>';
              html += generateSiteLinks(name, romaji, sites.video, true);
              html += '</div>';
            } else {
              html += '<div class="keyword-accordion-section"><div class="keyword-accordion-section-title">\u6F2B\u753B\u30B5\u30A4\u30C8</div>';
              html += generateSiteLinks(name, null, sites.manga, false);
              html += '</div>';
            }

            accordion.innerHTML = html;
            accordion.classList.add('active');
          }

          function closeAccordion(categoryId) {
            const accordion = document.getElementById('accordion-' + categoryId);
            accordion.classList.remove('active');
            accordion.innerHTML = '';
            document.querySelectorAll('.keyword-chip.selected').forEach(c => c.classList.remove('selected'));
          }

          function closePersonAccordion(personType) {
            const accordionId = personType === 'performer' ? 'accordion-performers' : 'accordion-authors';
            const accordion = document.getElementById(accordionId);
            accordion.classList.remove('active');
            accordion.innerHTML = '';
            document.querySelectorAll('.person-chip.selected').forEach(c => c.classList.remove('selected'));
          }

          function selectWork(chip) {
            const name = chip.dataset.name;
            const en = chip.dataset.en;

            closeSearchResult();
            document.querySelectorAll('.person-chip.selected').forEach(c => c.classList.remove('selected'));
            document.querySelectorAll('.keyword-accordion.active').forEach(a => {
              a.classList.remove('active');
              a.innerHTML = '';
            });

            chip.classList.add('selected');

            // \u89AA\u30AB\u30C6\u30B4\u30EA\u5185\u306E\u30A2\u30B3\u30FC\u30C7\u30A3\u30AA\u30F3\u3092\u898B\u3064\u3051\u308B
            const categoryContent = chip.closest('.category-content');
            const accordion = categoryContent.querySelector('.keyword-accordion');

            let html = '<div class="keyword-accordion-title"><span>\u300C' + name + '\u300D\u3067\u691C\u7D22</span><button class="close-btn" onclick="closeWorkAccordion(this)">\xD7</button></div>';

            html += '<div class="keyword-accordion-section"><div class="keyword-accordion-section-title">\u52D5\u753B\u30B5\u30A4\u30C8</div>';
            html += generateSiteLinks(name, en, sites.video, true);
            html += '</div>';

            html += '<div class="keyword-accordion-section"><div class="keyword-accordion-section-title">\u6F2B\u753B\u30B5\u30A4\u30C8</div>';
            html += generateSiteLinks(name, en, sites.manga, true);
            html += '</div>';

            accordion.innerHTML = html;
            accordion.classList.add('active');
          }

          function selectCharacter(chip) {
            const name = chip.dataset.name;
            const en = chip.dataset.en;
            const work = chip.dataset.work;

            closeSearchResult();
            document.querySelectorAll('.person-chip.selected').forEach(c => c.classList.remove('selected'));
            document.querySelectorAll('.keyword-accordion.active').forEach(a => {
              a.classList.remove('active');
              a.innerHTML = '';
            });

            chip.classList.add('selected');

            // \u89AA\u30AB\u30C6\u30B4\u30EA\u5185\u306E\u30A2\u30B3\u30FC\u30C7\u30A3\u30AA\u30F3\u3092\u898B\u3064\u3051\u308B
            const categoryContent = chip.closest('.category-content');
            const accordion = categoryContent.querySelector('.keyword-accordion');

            let html = '<div class="keyword-accordion-title"><span>\u300C' + name + '\u300D\u3067\u691C\u7D22</span><button class="close-btn" onclick="closeCharAccordion(this)">\xD7</button></div>';

            html += '<div class="keyword-accordion-section"><div class="keyword-accordion-section-title">\u52D5\u753B\u30B5\u30A4\u30C8</div>';
            html += generateSiteLinks(name, en, sites.video, true);
            html += '</div>';

            html += '<div class="keyword-accordion-section"><div class="keyword-accordion-section-title">\u6F2B\u753B\u30B5\u30A4\u30C8</div>';
            html += generateSiteLinks(name, en, sites.manga, true);
            html += '</div>';

            accordion.innerHTML = html;
            accordion.classList.add('active');
          }

          function closeWorkAccordion(btn) {
            const accordion = btn.closest('.keyword-accordion');
            accordion.classList.remove('active');
            accordion.innerHTML = '';
            document.querySelectorAll('.person-chip.selected').forEach(c => c.classList.remove('selected'));
          }

          function closeCharAccordion(btn) {
            const accordion = btn.closest('.keyword-accordion');
            accordion.classList.remove('active');
            accordion.innerHTML = '';
            document.querySelectorAll('.person-chip.selected').forEach(c => c.classList.remove('selected'));
          }

          function filterKeywords(type) {
            closeAllAccordions();

            document.querySelectorAll('.filter-btn').forEach(btn => {
              btn.classList.remove('active');
              if (btn.dataset.filter === type) {
                btn.classList.add('active');
              }
            });

            document.querySelectorAll('.keyword-chip').forEach(chip => {
              if (type === 'all' || chip.dataset.type === type) {
                chip.style.display = 'inline-block';
              } else {
                chip.style.display = 'none';
              }
            });

            document.querySelectorAll('.category-section').forEach(section => {
              let hasVisible = false;
              section.querySelectorAll('.keyword-chip').forEach(chip => {
                if (chip.style.display !== 'none') hasVisible = true;
              });
              section.style.display = hasVisible ? 'block' : 'none';
            });
          }
        <\/script>
      </body>
    </html>
  `;
}
__name(createKeywordsPage, "createKeywordsPage");
function createSitesPage(sites) {
  const videoSites = sites.filter((site) => site.type === "video");
  const mangaSites = sites.filter((site) => site.type === "manga");
  const createSiteCards = /* @__PURE__ */ __name((siteList) => {
    return siteList.map((site) => `
      <a href="${site.homeUrl}" target="_blank" class="site-card">
        <div class="site-card-name">${site.name}</div>
        <div class="site-card-desc">${site.description}</div>
      </a>
    `).join("");
  }, "createSiteCards");
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>\u30B5\u30A4\u30C8\u4E00\u89A7 - Ero-Hub</title>
        <style>
          ${getCommonStyles()}
        </style>
      </head>
      <body>
        <div class="container">
          <a href="/adult" class="back-link">\u2190 \u623B\u308B</a>
          <h1>Ero-Hub</h1>

          <div class="section-title">\u52D5\u753B\u30B5\u30A4\u30C8</div>
          <div class="card-grid">
            ${createSiteCards(videoSites)}
          </div>

          <div class="section-title">\u6F2B\u753B\u30B5\u30A4\u30C8</div>
          <div class="card-grid">
            ${createSiteCards(mangaSites)}
          </div>
        </div>
      </body>
    </html>
  `;
}
__name(createSitesPage, "createSitesPage");

// src/handlers/adult.js
async function handleAdult(request, env) {
  const url = new URL(request.url);
  const path = url.pathname;
  if (path === "/adult" || path === "/adult/") {
    return new Response(createAdultTopPage(), {
      headers: { "Content-Type": "text/html;charset=utf-8" }
    });
  }
  if (path === "/adult/keywords") {
    return new Response(createKeywordsPage(SEARCH_KEYWORDS, ADULT_SITES, VIDEO_PERFORMERS, MANGA_AUTHORS, WORKS, CHARACTERS), {
      headers: { "Content-Type": "text/html;charset=utf-8" }
    });
  }
  if (path === "/adult/sites") {
    return new Response(createSitesPage(ADULT_SITES), {
      headers: { "Content-Type": "text/html;charset=utf-8" }
    });
  }
  return new Response("\u30DA\u30FC\u30B8\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093", {
    status: 404,
    headers: { "Content-Type": "text/plain;charset=utf-8" }
  });
}
__name(handleAdult, "handleAdult");

// src/handlers/cron/pushMessage.js
init_checked_fetch();
init_modules_watch_stub();
async function pushMessageJob(env) {
  try {
    const now = /* @__PURE__ */ new Date();
    const currentTime = formatDateToYYYYMMDDHHMM(now);
    console.log(`\u30D7\u30C3\u30B7\u30E5\u30E1\u30C3\u30BB\u30FC\u30B8\u30B8\u30E7\u30D6\u958B\u59CB: ${currentTime}`);
    const pendingMessages = await env.DB.prepare(`
      SELECT id, userId, message
      FROM push_messages
      WHERE sendTime <= ? AND sentFlag = 0
      ORDER BY sendTime ASC
    `).bind(currentTime).all();
    console.log(`\u9001\u4FE1\u5F85\u3061\u30E1\u30C3\u30BB\u30FC\u30B8\u6570: ${pendingMessages.results.length}`);
    for (const msg of pendingMessages.results) {
      try {
        await env.DB.prepare(`
          UPDATE push_messages
          SET sentFlag = 1
          WHERE id = ?
        `).bind(msg.id).run();
        await sendPushMessage(env, msg.userId, msg.message);
        console.log(`\u30E1\u30C3\u30BB\u30FC\u30B8\u9001\u4FE1\u6210\u529F - ID: ${msg.id}, User: ${msg.userId}`);
      } catch (error) {
        console.error(`\u30E1\u30C3\u30BB\u30FC\u30B8\u9001\u4FE1\u5931\u6557 - ID: ${msg.id}, User: ${msg.userId}`, error);
      }
    }
    console.log("\u30D7\u30C3\u30B7\u30E5\u30E1\u30C3\u30BB\u30FC\u30B8\u30B8\u30E7\u30D6\u5B8C\u4E86");
  } catch (error) {
    console.error("\u30D7\u30C3\u30B7\u30E5\u30E1\u30C3\u30BB\u30FC\u30B8\u30B8\u30E7\u30D6\u30A8\u30E9\u30FC:", error);
  }
}
__name(pushMessageJob, "pushMessageJob");
async function sendPushMessage(env, userId, message) {
  const response = await fetch("https://api.line.me/v2/bot/message/push", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${env.LINE_CHANNEL_ACCESS_TOKEN}`
    },
    body: JSON.stringify({
      to: userId,
      messages: [{
        type: "text",
        text: message
      }]
    })
  });
  if (!response.ok) {
    const errorData = await response.text();
    throw new Error(`LINE API \u30A8\u30E9\u30FC: ${response.status} - ${errorData}`);
  }
}
__name(sendPushMessage, "sendPushMessage");
function formatDateToYYYYMMDDHHMM(date) {
  const jstDate = new Date(date.getTime() + 9 * 60 * 60 * 1e3);
  const year = jstDate.getUTCFullYear();
  const month = String(jstDate.getUTCMonth() + 1).padStart(2, "0");
  const day = String(jstDate.getUTCDate()).padStart(2, "0");
  const hours = String(jstDate.getUTCHours()).padStart(2, "0");
  const minutes = String(jstDate.getUTCMinutes()).padStart(2, "0");
  return `${year}${month}${day}${hours}${minutes}`;
}
__name(formatDateToYYYYMMDDHHMM, "formatDateToYYYYMMDDHHMM");

// src/handlers/cron/dormantUserCheck.js
init_checked_fetch();
init_modules_watch_stub();
init_messages();
async function dormantUserCheckJob(env) {
  try {
    console.log("\u4F11\u7720\u30E6\u30FC\u30B6\u30FC\u30C1\u30A7\u30C3\u30AF\u30B8\u30E7\u30D6\u958B\u59CB");
    const now = /* @__PURE__ */ new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    for (const days of DORMANT_CHECK_DAYS) {
      const targetDate = new Date(today);
      targetDate.setDate(targetDate.getDate() - days);
      const targetDateStr = formatDateToYYYYMMDD(targetDate);
      console.log(`${days}\u65E5\u9593\u4F11\u7720\u306E\u30E6\u30FC\u30B6\u30FC\u3092\u30C1\u30A7\u30C3\u30AF (\u6700\u7D42\u6D3B\u52D5\u65E5: ${targetDateStr})`);
      const dormantUsers = await env.DB.prepare(`
        SELECT DISTINCT ui.userId, ui.name
        FROM user_info ui
        WHERE ui.userId IN (
          SELECT userId
          FROM link
          WHERE date(date) = date(?)
          GROUP BY userId
        )
        AND ui.userId NOT IN (
          SELECT userId
          FROM link
          WHERE date(date) > date(?)
          GROUP BY userId
        )
      `).bind(targetDateStr, targetDateStr).all();
      console.log(`${days}\u65E5\u9593\u4F11\u7720\u30E6\u30FC\u30B6\u30FC\u6570: ${dormantUsers.results.length}`);
      for (const user of dormantUsers.results) {
        const message = DORMANT_DAY_MESSAGE_MAP[days];
        const todayJST = new Date(now.getTime() + 9 * 60 * 60 * 1e3);
        const today23JST = new Date(todayJST);
        today23JST.setUTCHours(23, 0, 0, 0);
        const sendTimeUTC = new Date(today23JST.getTime() - 9 * 60 * 60 * 1e3);
        const sendTime = formatDateToYYYYMMDDHHMM2(sendTimeUTC);
        await env.DB.prepare(`
          INSERT INTO push_messages (userId, sendTime, message)
          VALUES (?, ?, ?)
        `).bind(user.userId, sendTime, message).run();
        console.log(`\u30E1\u30C3\u30BB\u30FC\u30B8\u633F\u5165: User ${user.name} (${user.userId}) - ${days}\u65E5\u9593\u4F11\u7720`);
      }
    }
    console.log("\u4F11\u7720\u30E6\u30FC\u30B6\u30FC\u30C1\u30A7\u30C3\u30AF\u30B8\u30E7\u30D6\u5B8C\u4E86");
  } catch (error) {
    console.error("\u4F11\u7720\u30E6\u30FC\u30B6\u30FC\u30C1\u30A7\u30C3\u30AF\u30B8\u30E7\u30D6\u30A8\u30E9\u30FC:", error);
  }
}
__name(dormantUserCheckJob, "dormantUserCheckJob");
function formatDateToYYYYMMDD(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
__name(formatDateToYYYYMMDD, "formatDateToYYYYMMDD");
function formatDateToYYYYMMDDHHMM2(date) {
  const jstDate = new Date(date.getTime() + 9 * 60 * 60 * 1e3);
  const year = jstDate.getUTCFullYear();
  const month = String(jstDate.getUTCMonth() + 1).padStart(2, "0");
  const day = String(jstDate.getUTCDate()).padStart(2, "0");
  const hours = String(jstDate.getUTCHours()).padStart(2, "0");
  const minutes = String(jstDate.getUTCMinutes()).padStart(2, "0");
  return `${year}${month}${day}${hours}${minutes}`;
}
__name(formatDateToYYYYMMDDHHMM2, "formatDateToYYYYMMDDHHMM");

// src/index.js
var src_default = {
  async fetch(request, env) {
    try {
      const url = new URL(request.url);
      const path = url.pathname;
      if (path === "/webhook" && request.method === "POST") {
        return handleWebhook(request, env);
      }
      if (path === "/callback") {
        return handleCallback(request, env);
      }
      if (path.startsWith("/adult")) {
        return handleAdult(request, env);
      }
      if (path === "/" || path === "") {
        return handleMain(request, env);
      }
      if (path === "/register-name" && request.method === "POST") {
        return handleRegister(request, env);
      }
      if (path === "/increment" && request.method === "POST") {
        return handleIncrement(request, env);
      }
      if (path === "/ranking") {
        return handleRanking(request, env);
      }
      if (path.startsWith("/user/")) {
        return handleUserDetail(request, env);
      }
      return new Response("\u30DA\u30FC\u30B8\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093", {
        status: 404,
        headers: { "Content-Type": "text/plain;charset=utf-8" }
      });
    } catch (error) {
      console.error("\u4E00\u822C\u30A8\u30E9\u30FC:", error);
      return new Response("\u30B5\u30FC\u30D0\u30FC\u30A8\u30E9\u30FC\u304C\u767A\u751F\u3057\u307E\u3057\u305F", {
        status: 500,
        headers: { "Content-Type": "text/plain;charset=utf-8" }
      });
    }
  },
  async scheduled(event, env, ctx) {
    console.log(`Cron\u5B9F\u884C: ${event.cron}`);
    const now = /* @__PURE__ */ new Date();
    const jstNow = new Date(now.getTime() + 9 * 60 * 60 * 1e3);
    const hours = jstNow.getUTCHours();
    const minutes = jstNow.getUTCMinutes();
    console.log(`\u73FE\u5728\u6642\u523B (JST): ${hours}:${minutes}`);
    ctx.waitUntil(pushMessageJob(env));
    if (hours === 0 && minutes >= 0 && minutes < 5) {
      console.log("\u65E5\u672C\u6642\u95930\u6642\u306E\u305F\u3081\u4F11\u7720\u30E6\u30FC\u30B6\u30FC\u30C1\u30A7\u30C3\u30AF\u3092\u5B9F\u884C");
      ctx.waitUntil(dormantUserCheckJob(env));
    }
  }
};

// ../../.npm/_npx/32026684e21afda6/node_modules/wrangler/templates/middleware/middleware-ensure-req-body-drained.ts
init_checked_fetch();
init_modules_watch_stub();
var drainBody = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } finally {
    try {
      if (request.body !== null && !request.bodyUsed) {
        const reader = request.body.getReader();
        while (!(await reader.read()).done) {
        }
      }
    } catch (e) {
      console.error("Failed to drain the unused request body.", e);
    }
  }
}, "drainBody");
var middleware_ensure_req_body_drained_default = drainBody;

// ../../.npm/_npx/32026684e21afda6/node_modules/wrangler/templates/middleware/middleware-miniflare3-json-error.ts
init_checked_fetch();
init_modules_watch_stub();
function reduceError(e) {
  return {
    name: e?.name,
    message: e?.message ?? String(e),
    stack: e?.stack,
    cause: e?.cause === void 0 ? void 0 : reduceError(e.cause)
  };
}
__name(reduceError, "reduceError");
var jsonError = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } catch (e) {
    const error = reduceError(e);
    return Response.json(error, {
      status: 500,
      headers: { "MF-Experimental-Error-Stack": "true" }
    });
  }
}, "jsonError");
var middleware_miniflare3_json_error_default = jsonError;

// .wrangler/tmp/bundle-h0yAM1/middleware-insertion-facade.js
var __INTERNAL_WRANGLER_MIDDLEWARE__ = [
  middleware_ensure_req_body_drained_default,
  middleware_miniflare3_json_error_default
];
var middleware_insertion_facade_default = src_default;

// ../../.npm/_npx/32026684e21afda6/node_modules/wrangler/templates/middleware/common.ts
init_checked_fetch();
init_modules_watch_stub();
var __facade_middleware__ = [];
function __facade_register__(...args) {
  __facade_middleware__.push(...args.flat());
}
__name(__facade_register__, "__facade_register__");
function __facade_invokeChain__(request, env, ctx, dispatch, middlewareChain) {
  const [head, ...tail] = middlewareChain;
  const middlewareCtx = {
    dispatch,
    next(newRequest, newEnv) {
      return __facade_invokeChain__(newRequest, newEnv, ctx, dispatch, tail);
    }
  };
  return head(request, env, ctx, middlewareCtx);
}
__name(__facade_invokeChain__, "__facade_invokeChain__");
function __facade_invoke__(request, env, ctx, dispatch, finalMiddleware) {
  return __facade_invokeChain__(request, env, ctx, dispatch, [
    ...__facade_middleware__,
    finalMiddleware
  ]);
}
__name(__facade_invoke__, "__facade_invoke__");

// .wrangler/tmp/bundle-h0yAM1/middleware-loader.entry.ts
var __Facade_ScheduledController__ = class ___Facade_ScheduledController__ {
  constructor(scheduledTime, cron, noRetry) {
    this.scheduledTime = scheduledTime;
    this.cron = cron;
    this.#noRetry = noRetry;
  }
  static {
    __name(this, "__Facade_ScheduledController__");
  }
  #noRetry;
  noRetry() {
    if (!(this instanceof ___Facade_ScheduledController__)) {
      throw new TypeError("Illegal invocation");
    }
    this.#noRetry();
  }
};
function wrapExportedHandler(worker) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return worker;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  const fetchDispatcher = /* @__PURE__ */ __name(function(request, env, ctx) {
    if (worker.fetch === void 0) {
      throw new Error("Handler does not export a fetch() function.");
    }
    return worker.fetch(request, env, ctx);
  }, "fetchDispatcher");
  return {
    ...worker,
    fetch(request, env, ctx) {
      const dispatcher = /* @__PURE__ */ __name(function(type, init) {
        if (type === "scheduled" && worker.scheduled !== void 0) {
          const controller = new __Facade_ScheduledController__(
            Date.now(),
            init.cron ?? "",
            () => {
            }
          );
          return worker.scheduled(controller, env, ctx);
        }
      }, "dispatcher");
      return __facade_invoke__(request, env, ctx, dispatcher, fetchDispatcher);
    }
  };
}
__name(wrapExportedHandler, "wrapExportedHandler");
function wrapWorkerEntrypoint(klass) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return klass;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  return class extends klass {
    #fetchDispatcher = /* @__PURE__ */ __name((request, env, ctx) => {
      this.env = env;
      this.ctx = ctx;
      if (super.fetch === void 0) {
        throw new Error("Entrypoint class does not define a fetch() function.");
      }
      return super.fetch(request);
    }, "#fetchDispatcher");
    #dispatcher = /* @__PURE__ */ __name((type, init) => {
      if (type === "scheduled" && super.scheduled !== void 0) {
        const controller = new __Facade_ScheduledController__(
          Date.now(),
          init.cron ?? "",
          () => {
          }
        );
        return super.scheduled(controller);
      }
    }, "#dispatcher");
    fetch(request) {
      return __facade_invoke__(
        request,
        this.env,
        this.ctx,
        this.#dispatcher,
        this.#fetchDispatcher
      );
    }
  };
}
__name(wrapWorkerEntrypoint, "wrapWorkerEntrypoint");
var WRAPPED_ENTRY;
if (typeof middleware_insertion_facade_default === "object") {
  WRAPPED_ENTRY = wrapExportedHandler(middleware_insertion_facade_default);
} else if (typeof middleware_insertion_facade_default === "function") {
  WRAPPED_ENTRY = wrapWorkerEntrypoint(middleware_insertion_facade_default);
}
var middleware_loader_entry_default = WRAPPED_ENTRY;
export {
  __INTERNAL_WRANGLER_MIDDLEWARE__,
  middleware_loader_entry_default as default
};
//# sourceMappingURL=index.js.map
