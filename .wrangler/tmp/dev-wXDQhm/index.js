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

// .wrangler/tmp/bundle-E7dNA7/checked-fetch.js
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
  ".wrangler/tmp/bundle-E7dNA7/checked-fetch.js"() {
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

// .wrangler/tmp/bundle-E7dNA7/middleware-loader.entry.ts
init_checked_fetch();
init_modules_watch_stub();

// .wrangler/tmp/bundle-E7dNA7/middleware-insertion-facade.js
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
            
            <a href="/ranking" class="ranking-button">
              \u{1F451} \u30E9\u30F3\u30AD\u30F3\u30B0\u3092\u898B\u308B
            </a>
  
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
  { id: 1, ja: "\u53EF\u611B\u3044", en: "pretty", category: "appearance", type: "video" },
  { id: 2, ja: "\u7F8E\u5C11\u5973", en: "nymph", category: "appearance", type: "video" },
  { id: 3, ja: "\u7AE5\u9854", en: "loli", category: "appearance", type: "video" },
  { id: 4, ja: "\u30ED\u30EA", en: "loli", category: "appearance", type: "video" },
  { id: 5, ja: "\u65E5\u713C\u3051", en: "tanned", category: "appearance", type: "video" },
  { id: 6, ja: "\u30E1\u30AC\u30CD", en: "glasses", category: "appearance", type: "video" },
  { id: 7, ja: "\u5C0F\u67C4", en: "petite", category: "appearance", type: "video" },
  { id: 8, ja: "\u30B9\u30EA\u30E0", en: "slim", category: "appearance", type: "video" },
  { id: 9, ja: "\u307D\u3063\u3061\u3083\u308A", en: "chubby", category: "appearance", type: "video" },
  { id: 10, ja: "\u719F\u5973", en: "mature", category: "appearance", type: "video" },
  { id: 11, ja: "\u91D1\u9AEA", en: "blond", category: "appearance", type: "video" },
  { id: 12, ja: "\u30C4\u30A4\u30F3\u30C6\u30FC\u30EB", en: "pigtails", category: "appearance", type: "video" },
  { id: 13, ja: "\u30DD\u30CB\u30FC\u30C6\u30FC\u30EB", en: "ponytail", category: "appearance", type: "video" },
  { id: 14, ja: "\u30B7\u30E7\u30FC\u30C8\u30AB\u30C3\u30C8", en: "short hair", category: "appearance", type: "video" },
  { id: 15, ja: "\u598A\u5A66", en: "pregnant", category: "appearance", type: "video" },
  { id: 16, ja: "AV\u5973\u512A", en: "pornstar", category: "appearance", type: "video" },
  // === 体位 ===
  { id: 20, ja: "\u9A0E\u4E57\u4F4D", en: "cowgirl", category: "position", type: "video" },
  { id: 21, ja: "\u30D0\u30C3\u30AF", en: "doggy style", category: "position", type: "video" },
  { id: 22, ja: "\u6B63\u5E38\u4F4D", en: "missionary", category: "position", type: "video" },
  { id: 23, ja: "\u7ACB\u4F4D", en: "standing", category: "position", type: "video" },
  { id: 24, ja: "\u5EA7\u4F4D", en: "sitting", category: "position", type: "video" },
  // === プレイスタイル ===
  { id: 30, ja: "\u4E2D\u51FA\u3057", en: "creampie", category: "play", type: "video" },
  { id: 31, ja: "\u751F\u633F\u5165", en: "bareback", category: "play", type: "video" },
  { id: 32, ja: "\u30D5\u30A7\u30E9", en: "blowjob", category: "play", type: "video" },
  { id: 33, ja: "\u30A4\u30E9\u30DE\u30C1\u30AA", en: "deepthroat", category: "play", type: "video" },
  { id: 34, ja: "\u9854\u5C04", en: "facial", category: "play", type: "video" },
  { id: 35, ja: "\u6F6E\u5439\u304D", en: "squirting", category: "play", type: "video" },
  { id: 36, ja: "\u30D1\u30A4\u30BA\u30EA", en: "titfuck", category: "play", type: "video" },
  { id: 37, ja: "\u624B\u30B3\u30AD", en: "handjob", category: "play", type: "video" },
  { id: 38, ja: "\u8DB3\u30B3\u30AD", en: "footjob", category: "play", type: "video" },
  { id: 39, ja: "\u30AA\u30CA\u30CB\u30FC", en: "masturbation", category: "play", type: "video" },
  { id: 40, ja: "\u30AF\u30F3\u30CB", en: "cunnilingus", category: "play", type: "video" },
  { id: 41, ja: "\u624B\u30DE\u30F3", en: "fingering", category: "play", type: "video" },
  { id: 42, ja: "\u30A2\u30CA\u30EB", en: "anal", category: "play", type: "video" },
  { id: 43, ja: "3P", en: "threesome", category: "play", type: "video" },
  { id: 44, ja: "\u4E71\u4EA4", en: "orgy", category: "play", type: "video" },
  { id: 45, ja: "\u3076\u3063\u304B\u3051", en: "bukkake", category: "play", type: "video" },
  { id: 46, ja: "\u3054\u3063\u304F\u3093", en: "cum swallow", category: "play", type: "video" },
  // === ムービースタイル ===
  { id: 50, ja: "\u7121\u4FEE\u6B63", en: "uncensored", category: "movie", type: "video" },
  { id: 51, ja: "\u30CF\u30E1\u64AE\u308A", en: "POV", category: "movie", type: "video" },
  { id: 52, ja: "\u500B\u4EBA\u64AE\u5F71", en: "homemade", category: "movie", type: "video" },
  { id: 53, ja: "\u76D7\u64AE", en: "hidden cam", category: "movie", type: "video" },
  { id: 54, ja: "\u8997\u304D", en: "voyeur", category: "movie", type: "video" },
  // === コスチューム ===
  { id: 60, ja: "\u5236\u670D", en: "school uniform", category: "costume", type: "video" },
  { id: 61, ja: "\u5973\u5B50\u6821\u751F", en: "schoolgirl", category: "costume", type: "video" },
  { id: 62, ja: "\u30B3\u30B9\u30D7\u30EC", en: "cosplay", category: "costume", type: "video" },
  { id: 63, ja: "\u30E1\u30A4\u30C9", en: "maid", category: "costume", type: "video" },
  { id: 64, ja: "\u770B\u8B77\u5E2B", en: "nurse", category: "costume", type: "video" },
  { id: 65, ja: "OL", en: "office lady", category: "costume", type: "video" },
  { id: 66, ja: "\u79D8\u66F8", en: "secretary", category: "costume", type: "video" },
  { id: 67, ja: "\u30C1\u30A2\u30AC\u30FC\u30EB", en: "cheerleader", category: "costume", type: "video" },
  { id: 68, ja: "\u6C34\u7740", en: "swimsuit", category: "costume", type: "video" },
  { id: 69, ja: "\u30D3\u30AD\u30CB", en: "bikini", category: "costume", type: "video" },
  { id: 70, ja: "\u4E0B\u7740", en: "lingerie", category: "costume", type: "video" },
  { id: 71, ja: "\u30D1\u30F3\u30B9\u30C8", en: "pantyhose", category: "costume", type: "video" },
  { id: 72, ja: "\u7DB2\u30BF\u30A4\u30C4", en: "fishnet", category: "costume", type: "video" },
  { id: 73, ja: "\u7740\u7269", en: "kimono", category: "costume", type: "video" },
  { id: 74, ja: "\u30D0\u30CB\u30FC\u30AC\u30FC\u30EB", en: "bunny girl", category: "costume", type: "video" },
  { id: 75, ja: "\u4F53\u64CD\u670D", en: "gym uniform", category: "costume", type: "video" },
  // === シチュエーション ===
  { id: 80, ja: "\u7D20\u4EBA", en: "amateur", category: "situation", type: "video" },
  { id: 81, ja: "\u4EBA\u59BB", en: "housewife", category: "situation", type: "video" },
  { id: 82, ja: "\u4E0D\u502B", en: "cheating", category: "situation", type: "video" },
  { id: 83, ja: "\u5BDD\u53D6\u3089\u308C", en: "cuckold", category: "situation", type: "video" },
  { id: 84, ja: "\u30CA\u30F3\u30D1", en: "pick up", category: "situation", type: "video" },
  { id: 85, ja: "\u75F4\u6F22", en: "groper", category: "situation", type: "video" },
  { id: 86, ja: "\u30DE\u30C3\u30B5\u30FC\u30B8", en: "massage", category: "situation", type: "video" },
  { id: 87, ja: "\u6E29\u6CC9", en: "hot spring", category: "situation", type: "video" },
  { id: 88, ja: "\u30AA\u30D5\u30A3\u30B9", en: "office", category: "situation", type: "video" },
  { id: 89, ja: "\u91CE\u5916", en: "outdoor", category: "situation", type: "video" },
  { id: 90, ja: "\u9732\u51FA", en: "public", category: "situation", type: "video" },
  { id: 91, ja: "\u9154\u3063\u6255\u3044", en: "drunk", category: "situation", type: "video" },
  { id: 92, ja: "\u30AB\u30C3\u30D7\u30EB", en: "couple", category: "situation", type: "video" },
  // === 身体 ===
  { id: 100, ja: "\u5DE8\u4E73", en: "busty", category: "body", type: "video" },
  { id: 101, ja: "\u8CA7\u4E73", en: "small tits", category: "body", type: "video" },
  { id: 102, ja: "\u5DE8\u5C3B", en: "big ass", category: "body", type: "video" },
  { id: 103, ja: "\u30D1\u30A4\u30D1\u30F3", en: "shaved", category: "body", type: "video" },
  { id: 104, ja: "\u525B\u6BDB", en: "hairy", category: "body", type: "video" },
  { id: 105, ja: "\u6BCD\u4E73", en: "lactation", category: "body", type: "video" },
  // === ジャンル ===
  { id: 110, ja: "\u30EC\u30BA", en: "lesbian", category: "genre", type: "video" },
  { id: 111, ja: "SM", en: "bdsm", category: "genre", type: "video" },
  { id: 112, ja: "\u7DCA\u7E1B", en: "bondage", category: "genre", type: "video" },
  { id: 113, ja: "\u75F4\u5973", en: "femdom", category: "genre", type: "video" },
  { id: 114, ja: "\u8F2A\u59E6", en: "gangbang", category: "genre", type: "video" },
  { id: 115, ja: "\u8FD1\u89AA\u76F8\u59E6", en: "incest", category: "genre", type: "video" },
  { id: 116, ja: "\u30CB\u30E5\u30FC\u30CF\u30FC\u30D5", en: "shemale", category: "genre", type: "video" },
  { id: 117, ja: "\u30A2\u30CB\u30E1", en: "hentai", category: "genre", type: "video" },
  // === 年代 ===
  { id: 120, ja: "10\u4EE3", en: "teen", category: "age", type: "video" },
  { id: 121, ja: "\u51E6\u5973", en: "virgin", category: "age", type: "video" },
  { id: 122, ja: "MILF", en: "milf", category: "age", type: "video" },
  { id: 123, ja: "\u9AD8\u9F62\u719F\u5973", en: "granny", category: "age", type: "video" },
  // === その他 ===
  { id: 130, ja: "\u30D0\u30A4\u30D6", en: "vibrator", category: "other", type: "video" },
  { id: 131, ja: "\u30ED\u30FC\u30B7\u30E7\u30F3", en: "lotion", category: "other", type: "video" },
  { id: 132, ja: "\u30AA\u30A4\u30EB", en: "oil", category: "other", type: "video" },
  { id: 133, ja: "\u30A2\u30B8\u30A2", en: "asian", category: "other", type: "video" },
  { id: 134, ja: "\u97D3\u56FD", en: "korean", category: "other", type: "video" },
  { id: 135, ja: "\u4E2D\u56FD", en: "chinese", category: "other", type: "video" },
  // === 漫画用 ===
  { id: 200, ja: "NTR", en: "ntr", category: "genre", type: "manga" },
  { id: 201, ja: "\u50AC\u7720", en: "hypnosis", category: "genre", type: "manga" },
  { id: 202, ja: "\u89E6\u624B", en: "tentacle", category: "genre", type: "manga" },
  { id: 203, ja: "\u5973\u4F53\u5316", en: "genderswap", category: "genre", type: "manga" },
  { id: 204, ja: "\u5DE8\u4E73", en: "big breasts", category: "body", type: "manga" },
  { id: 205, ja: "\u30ED\u30EA", en: "loli", category: "appearance", type: "manga" },
  { id: 206, ja: "\u4EBA\u59BB", en: "married woman", category: "situation", type: "manga" },
  { id: 207, ja: "\u75F4\u6F22", en: "molester", category: "situation", type: "manga" },
  { id: 208, ja: "JK", en: "schoolgirl", category: "costume", type: "manga" },
  { id: 209, ja: "\u30E1\u30A4\u30C9", en: "maid", category: "costume", type: "manga" }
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
  // === 漫画サイト ===
  {
    id: 7,
    name: "\u540C\u4EBA\u30A2\u30F3\u30C6\u30CA",
    description: "\u540C\u4EBA\u4F5C\u54C1\u307E\u3068\u3081\u30B5\u30A4\u30C8",
    homeUrl: "https://doujinantena.top/",
    searchUrl: "https://doujinantena.top/?s=${search}",
    type: "manga"
  },
  {
    id: 8,
    name: "\u30A8\u30ED\u30DE\u30F3\u30AC\u30DD\u30F3",
    description: "\u7121\u6599\u30A8\u30ED\u6F2B\u753B\u30B5\u30A4\u30C8",
    homeUrl: "https://eromanga-pon.com/",
    searchUrl: "https://eromanga-pon.com/?s=${search}",
    type: "manga"
  },
  {
    id: 9,
    name: "\u540C\u4EBA\u306E\u68EE",
    description: "\u540C\u4EBA\u4F5C\u54C1\u307E\u3068\u3081\u30B5\u30A4\u30C8",
    homeUrl: "https://doujinnomori.com/",
    searchUrl: "https://doujinnomori.com/comics/free-search?type=&id=&keyword=${search}",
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
      margin-bottom: 20px;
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
function createKeywordsPage(keywords, sites) {
  const categories = [
    { id: "appearance", name: "\u5BB9\u59FF" },
    { id: "position", name: "\u4F53\u4F4D" },
    { id: "play", name: "\u30D7\u30EC\u30A4\u30B9\u30BF\u30A4\u30EB" },
    { id: "movie", name: "\u30E0\u30FC\u30D3\u30FC\u30B9\u30BF\u30A4\u30EB" },
    { id: "costume", name: "\u30B3\u30B9\u30C1\u30E5\u30FC\u30E0" },
    { id: "situation", name: "\u30B7\u30C1\u30E5\u30A8\u30FC\u30B7\u30E7\u30F3" },
    { id: "body", name: "\u8EAB\u4F53" },
    { id: "genre", name: "\u30B8\u30E3\u30F3\u30EB" },
    { id: "age", name: "\u5E74\u4EE3" },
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
        <div class="category-title">${category.name}</div>
        <div class="keyword-grid">
          ${keywordsHtml}
        </div>
        <div class="keyword-accordion" id="accordion-${category.id}"></div>
      </div>
    `;
  }).join("");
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

          <div class="filter-buttons">
            <button class="filter-btn active" data-filter="all" onclick="filterKeywords('all')">\u5168\u3066</button>
            <button class="filter-btn" data-filter="video" onclick="filterKeywords('video')">\u52D5\u753B</button>
            <button class="filter-btn" data-filter="manga" onclick="filterKeywords('manga')">\u6F2B\u753B</button>
          </div>

          ${categorySectionsHtml}
        </div>

        <script>
          const sites = ${sitesJson};

          function generateSiteLinks(keyword, keywordEn, siteList, showEnglish) {
            let html = '';
            siteList.forEach(site => {
              const url = site.searchUrl.replace('\${search}', encodeURIComponent(keyword));
              html += '<a href="' + url + '" target="_blank" class="site-link">' + site.name + '</a>';

              // \u82F1\u8A9E\u691C\u7D22\u30EA\u30F3\u30AF\uFF08useEnglish\u304Ctrue\u306E\u30B5\u30A4\u30C8\u306E\u307F\uFF09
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

            // \u65E2\u5B58\u306E\u30A2\u30B3\u30FC\u30C7\u30A3\u30AA\u30F3\u3092\u9589\u3058\u308B
            document.querySelectorAll('.keyword-accordion').forEach(acc => {
              acc.classList.remove('active');
              acc.innerHTML = '';
            });
            document.querySelectorAll('.keyword-chip.selected').forEach(c => c.classList.remove('selected'));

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

            // \u52D5\u753B\u30B5\u30A4\u30C8\u30EA\u30F3\u30AF\uFF08\u82F1\u8A9E\u691C\u7D22\u306F\u8868\u793A\u3057\u306A\u3044 - \u65E5\u672C\u8A9E\u5165\u529B\u306A\u306E\u3067\uFF09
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

            // \u691C\u7D22\u7D50\u679C\u30D1\u30CD\u30EB\u3092\u9589\u3058\u308B
            closeSearchResult();

            // \u5168\u3066\u306E\u30A2\u30B3\u30FC\u30C7\u30A3\u30AA\u30F3\u3092\u9589\u3058\u308B
            document.querySelectorAll('.keyword-accordion').forEach(acc => {
              acc.classList.remove('active');
              acc.innerHTML = '';
            });

            // \u524D\u306E\u9078\u629E\u3092\u89E3\u9664
            document.querySelectorAll('.keyword-chip.selected').forEach(c => c.classList.remove('selected'));

            // \u540C\u3058\u30AD\u30FC\u30EF\u30FC\u30C9\u3092\u30AF\u30EA\u30C3\u30AF\u3057\u305F\u5834\u5408\u306F\u9589\u3058\u308B\u3060\u3051
            if (chip.classList.contains('selected')) {
              chip.classList.remove('selected');
              return;
            }

            chip.classList.add('selected');

            // \u30AB\u30C6\u30B4\u30EA\u306E\u30A2\u30B3\u30FC\u30C7\u30A3\u30AA\u30F3\u3092\u53D6\u5F97
            const accordion = document.getElementById('accordion-' + categoryId);

            // \u30B3\u30F3\u30C6\u30F3\u30C4\u3092\u751F\u6210
            let html = '<div class="keyword-accordion-title"><span>\u300C' + ja + '\u300D\u3067\u691C\u7D22</span><button class="close-btn" onclick="closeAccordion(\\''+categoryId+'\\')">\xD7</button></div>';

            // \u52D5\u753B\u30B5\u30A4\u30C8
            html += '<div class="keyword-accordion-section"><div class="keyword-accordion-section-title">\u52D5\u753B\u30B5\u30A4\u30C8</div>';
            html += generateSiteLinks(ja, en, sites.video, true);
            html += '</div>';

            // \u6F2B\u753B\u30B5\u30A4\u30C8
            html += '<div class="keyword-accordion-section"><div class="keyword-accordion-section-title">\u6F2B\u753B\u30B5\u30A4\u30C8</div>';
            html += generateSiteLinks(ja, en, sites.manga, true);
            html += '</div>';

            accordion.innerHTML = html;
            accordion.classList.add('active');
          }

          function closeAccordion(categoryId) {
            const accordion = document.getElementById('accordion-' + categoryId);
            accordion.classList.remove('active');
            accordion.innerHTML = '';
            document.querySelectorAll('.keyword-chip.selected').forEach(c => c.classList.remove('selected'));
          }

          function filterKeywords(type) {
            // \u30A2\u30B3\u30FC\u30C7\u30A3\u30AA\u30F3\u3092\u9589\u3058\u308B
            document.querySelectorAll('.keyword-accordion').forEach(acc => {
              acc.classList.remove('active');
              acc.innerHTML = '';
            });
            document.querySelectorAll('.keyword-chip.selected').forEach(c => c.classList.remove('selected'));

            // Update active button
            document.querySelectorAll('.filter-btn').forEach(btn => {
              btn.classList.remove('active');
              if (btn.dataset.filter === type) {
                btn.classList.add('active');
              }
            });

            // Filter keyword chips
            document.querySelectorAll('.keyword-chip').forEach(chip => {
              if (type === 'all' || chip.dataset.type === type) {
                chip.style.display = 'inline-block';
              } else {
                chip.style.display = 'none';
              }
            });

            // Hide empty category sections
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
    return new Response(createKeywordsPage(SEARCH_KEYWORDS, ADULT_SITES), {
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

// .wrangler/tmp/bundle-E7dNA7/middleware-insertion-facade.js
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

// .wrangler/tmp/bundle-E7dNA7/middleware-loader.entry.ts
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
