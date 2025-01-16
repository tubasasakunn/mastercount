export default {
    async fetch(request, env) {
      try {
        const url = new URL(request.url);
        const path = url.pathname;
  
        // LINE認証コールバック
        if (path === '/callback') {
          const code = url.searchParams.get('code');
          if (!code) {
            return new Response('認証コードがありません', { 
              status: 400,
              headers: { 'Content-Type': 'text/plain;charset=utf-8' }
            });
          }
  
          try {
            // アクセストークンを取得
            const tokenResponse = await fetch('https://api.line.me/oauth2/v2.1/token', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
              },
              body: new URLSearchParams({
                grant_type: 'authorization_code',
                code,
                redirect_uri: env.LINE_CALLBACK_URL,
                client_id: env.LINE_CHANNEL_ID,
                client_secret: env.LINE_CHANNEL_SECRET,
              }),
            });
  
            const tokenData = await tokenResponse.json();
            if (!tokenData.access_token) {
              return new Response('アクセストークンの取得に失敗しました', { 
                status: 500,
                headers: { 'Content-Type': 'text/plain;charset=utf-8' }
              });
            }
  
            // ユーザープロフィールを取得
            const profileResponse = await fetch('https://api.line.me/v2/profile', {
              headers: { 'Authorization': `Bearer ${tokenData.access_token}` },
            });
  
            const profile = await profileResponse.json();
            if (!profile.userId) {
              return new Response('プロフィールの取得に失敗しました', { 
                status: 500,
                headers: { 'Content-Type': 'text/plain;charset=utf-8' }
              });
            }
  
            // セッションを設定
            const session = { userId: profile.userId };
            const headers = new Headers();
            headers.append('Set-Cookie', `session=${JSON.stringify(session)}; Path=/; HttpOnly; Secure; SameSite=Lax`);
            headers.append('Location', '/');
            
            // 302リダイレクトを返す
            return new Response(null, {
              status: 302,
              headers: headers
            });
  
          } catch (error) {
            console.error('LINE認証エラー:', error);
            return new Response('LINE認証処理中にエラーが発生しました', { 
              status: 500,
              headers: { 'Content-Type': 'text/plain;charset=utf-8' }
            });
          }
        }
  
        // メインページ
        if (path === '/' || path === '') {
          const session = await getSession(request);
          if (!session) {
            // LINE認証にリダイレクト
            const headers = new Headers();
            headers.append('Location', `https://access.line.me/oauth2/v2.1/authorize?response_type=code&client_id=${env.LINE_CHANNEL_ID}&redirect_uri=${env.LINE_CALLBACK_URL}&state=state&scope=profile`);
            return new Response(null, {
              status: 302,
              headers: headers
            });
          }
  
          try {
            // ユーザー情報を取得
            const userInfo = await env.DB.prepare(
              'SELECT * FROM user_info WHERE userId = ?'
            ).bind(session.userId).first();
  
            // 初回ログインの場合
            if (!userInfo) {
              return new Response(createNameInputForm(), {
                headers: { 'Content-Type': 'text/html;charset=utf-8' },
              });
            }
  
            // リンク履歴を取得（nullのリンクは除外）
              const linkHistory = await env.DB.prepare(`
                  SELECT count, link, date
                  FROM link 
                  WHERE userId = ? AND link IS NOT NULL
                  ORDER BY count DESC 
                  LIMIT 50
              `).bind(session.userId).all();
  
            // メインページを表示
            return new Response(createMainPage(userInfo, linkHistory.results), {
              headers: { 'Content-Type': 'text/html;charset=utf-8' },
            });
          } catch (error) {
            console.error('データベースエラー:', error);
            return new Response('データベース処理中にエラーが発生しました', { 
              status: 500,
              headers: { 'Content-Type': 'text/plain;charset=utf-8' }
            });
          }
        }
  
        // ユーザー名登録
        if (path === '/register-name' && request.method === 'POST') {
          const session = await getSession(request);
          if (!session) {
            const headers = new Headers();
            headers.append('Location', '/');
            return new Response(null, {
              status: 302,
              headers: headers
            });
          }
  
          try {
            const formData = await request.formData();
            const name = formData.get('name');
            if (!name) {
              return new Response('ユーザー名が必要です', { 
                status: 400,
                headers: { 'Content-Type': 'text/plain;charset=utf-8' }
              });
            }
  
            // ユーザー情報を登録
            await env.DB.prepare(
              'INSERT INTO user_info (userId, name, count) VALUES (?, ?, 0)'
            ).bind(session.userId, name).run();
  
            const headers = new Headers();
            headers.append('Location', '/');
            return new Response(null, {
              status: 302,
              headers: headers
            });
          } catch (error) {
            console.error('ユーザー登録エラー:', error);
            return new Response('ユーザー登録中にエラーが発生しました', { 
              status: 500,
              headers: { 'Content-Type': 'text/plain;charset=utf-8' }
            });
          }
        }
  
        // カウントアップとリンク追加
        if (path === '/increment' && request.method === 'POST') {
          const session = await getSession(request);
          if (!session) {
            const headers = new Headers();
            headers.append('Location', '/');
            return new Response(null, {
              status: 302,
              headers: headers
            });
          }
  
          try {
            const formData = await request.formData();
            const link = formData.get('link');
  
            // D1のトランザクションAPIを使用
            await env.DB.prepare(`
              INSERT INTO user_info (userId, count)
              VALUES (?, 1)
              ON CONFLICT (userId) DO UPDATE
              SET count = count + 1
              WHERE userId = ?
            `).bind(session.userId, session.userId)
            .first()
            .then(async () => {
              // 毎回linkテーブルに記録を追加（linkが空の場合はnullとして保存）
              await env.DB.prepare(`
                INSERT INTO link (userId, count, link) 
                VALUES (?, (SELECT count FROM user_info WHERE userId = ?), ?)
              `).bind(session.userId, session.userId, link && link.trim() !== '' ? link : null).run();
            });
  
            const headers = new Headers();
            headers.append('Location', '/');
            return new Response(null, {
              status: 302,
              headers: headers
            });
          } catch (error) {
            console.error('カウントアップエラー:', error);
            return new Response('カウントアップ中にエラーが発生しました', { 
              status: 500,
              headers: { 'Content-Type': 'text/plain;charset=utf-8' }
            });
          }
        }
  
        // ランキングページ
          if (path === '/ranking') {
              try {
              // ランキングデータを取得（userIdも含める）
              const rankings = await env.DB.prepare(`
                  SELECT userId, name, count 
                  FROM user_info 
                  ORDER BY count DESC 
                  LIMIT 100
              `).all();
          
              return new Response(createRankingPage(rankings.results), {
                  headers: { 'Content-Type': 'text/html;charset=utf-8' },
              });
              } catch (error) {
              console.error('ランキング取得エラー:', error);
              return new Response('ランキングの取得中にエラーが発生しました', { 
                  status: 500,
                  headers: { 'Content-Type': 'text/plain;charset=utf-8' }
              });
              }
          }
  
        // ユーザー詳細ページ
        if (path.startsWith('/user/')) {
          try {
            const userId = path.split('/')[2];
            if (!userId) {
              return new Response('ユーザーIDが必要です', { 
                status: 400,
                headers: { 'Content-Type': 'text/plain;charset=utf-8' }
              });
            }
  
            // ユーザー情報を取得
            const userInfo = await env.DB.prepare(
              'SELECT * FROM user_info WHERE userId = ?'
            ).bind(userId).first();
  
            if (!userInfo) {
              return new Response('ユーザーが見つかりません', { 
                status: 404,
                headers: { 'Content-Type': 'text/plain;charset=utf-8' }
              });
            }
  
            // リンク履歴を取得（nullのリンクは除外）
            const linkHistory = await env.DB.prepare(`
              SELECT count, link, date
              FROM link 
              WHERE userId = ? AND link IS NOT NULL
              ORDER BY count DESC 
              LIMIT 50
            `).bind(userId).all();
  
            return new Response(createUserDetailPage(userInfo, linkHistory.results), {
              headers: { 'Content-Type': 'text/html;charset=utf-8' },
            });
          } catch (error) {
            console.error('ユーザー詳細取得エラー:', error);
            return new Response('ユーザー詳細の取得中にエラーが発生しました', { 
              status: 500,
              headers: { 'Content-Type': 'text/plain;charset=utf-8' }
            });
          }
        }
  
        // 404 Not Found
        return new Response('ページが見つかりません', { 
          status: 404,
          headers: { 'Content-Type': 'text/plain;charset=utf-8' }
        });
  
      } catch (error) {
        console.error('一般エラー:', error);
        return new Response('サーバーエラーが発生しました', { 
          status: 500,
          headers: { 'Content-Type': 'text/plain;charset=utf-8' }
        });
      }
    },
  };
  
  // セッション取得
  async function getSession(request) {
    const cookies = request.headers.get('Cookie') || '';
    const sessionCookie = cookies.split(';').find(c => c.trim().startsWith('session='));
    if (!sessionCookie) return null;
    
    try {
      return JSON.parse(decodeURIComponent(sessionCookie.split('=')[1]));
    } catch {
      return null;
    }
  }
  
  // 名前入力フォーム
  function createNameInputForm() {
    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1">
          <title>ユーザー名登録</title>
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
          <h1>ユーザー名を入力してください</h1>
          <form action="/register-name" method="POST">
            <input type="text" name="name" required placeholder="ユーザー名">
            <button type="submit">登録</button>
          </form>
        </body>
      </html>
    `;
  }
  
  function createRankingPage(rankings) {
      return `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <title>カウンターランキング</title>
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
              <a href="/" class="back-button">戻る</a>
              <h1>カウントランキング</h1>
              <table class="ranking-table">
                <thead>
                  <tr>
                    <th>順位</th>
                    <th>名前</th>
                    <th>カウント数</th>
                  </tr>
                </thead>
                <tbody>
                  ${rankings.map((user, index) => `
                    <tr class="rank-${index + 1}">
                      <td>${index + 1}</td>
                      <td><a href="/user/${user.userId}" class="user-link">${user.name}</a></td>
                      <td>${user.count}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </body>
        </html>
      `;
    }
  
  // メインページ
  function createMainPage(userInfo, linkHistory) {
      return `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <title>カウンターアプリ</title>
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
              <h1>こんにちは、${userInfo.name}さん</h1>
              <div class="count">現在のカウント: ${userInfo.count}</div>
              <form action="/increment" method="POST">
                <button type="submit" class="count-button">タップして<br>カウントアップ</button>
                <input type="text" name="link" placeholder="リンクを入力（任意）">
              </form>
              
              <a href="/ranking" class="ranking-button">
                👑 ランキングを見る
              </a>
  
              <table class="history-table">
                <thead>
                  <tr>
                    <th>カウント</th>
                    <th>リンク</th>
                    <th>日付</th>
                  </tr>
                </thead>
                <tbody>
                  ${linkHistory.map(entry => `
                    <tr>
                      <td>${entry.count}</td>
                      <td class="link-cell">
                        <a href="${entry.link}" target="_blank">${entry.link}</a>
                      </td>
                      <td>${new Date(entry.date).toLocaleString('ja-JP')}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </body>
        </html>
      `;
    }
  
  // ユーザー詳細ページ
  function createUserDetailPage(userInfo, linkHistory) {
    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1">
          <title>${userInfo.name}さんの詳細</title>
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
            <a href="/ranking" class="back-button">ランキングに戻る</a>
            
            <div class="user-info">
              <h1>${userInfo.name}さんの記録</h1>
              <div class="count">累計カウント数: ${userInfo.count}</div>
            </div>
  
            <table class="history-table">
              <thead>
                <tr>
                  <th>カウント</th>
                  <th>リンク</th>
                </tr>
              </thead>
              <tbody>
                ${linkHistory.map(entry => `
                  <tr>
                    <td>${entry.count}</td>
                    <td class="link-cell">
                      ${entry.link ? `<a href="${entry.link}" target="_blank">${entry.link}</a>` : '-'}
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </body>
      </html>
    `;
  }