/**
 * メインページのHTMLを生成
 * @param {Object} userInfo - ユーザー情報
 * @param {Array} linkHistory - リンク履歴
 * @param {number} yearCount - 今年のカウント数
 * @param {number} currentYear - 今年
 * @returns {string}
 */
export function createMainPage(userInfo, linkHistory, yearCount, currentYear) {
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
            <h1>こんにちは、${userInfo.name}さん</h1>
            <div class="count">${currentYear}年カウント: ${yearCount}</div>
            <form action="/increment" method="POST">
              <button type="submit" class="count-button">マスター<br>カウント</button>
              <input type="text" name="link" placeholder="リンクを入力（任意）">
            </form>
            
            <div style="display: flex; gap: 10px; flex-wrap: wrap; justify-content: center;">
              <a href="/ranking" class="ranking-button">
                👑 ランキングを見る
              </a>
              <a href="/adult" class="ranking-button" style="background-color: #ff6b6b;">
                🔞 Ero-Hub
              </a>
            </div>
  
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
                    <td>${entry.yearCount}</td>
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