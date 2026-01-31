/**
 * ユーザー詳細ページのHTMLを生成
 * @param {Object} userInfo - ユーザー情報
 * @param {Array} linkHistory - リンク履歴
 * @param {number} yearCount - 今年のカウント数
 * @param {number} currentYear - 今年
 * @returns {string}
 */
export function createUserDetailPage(userInfo, linkHistory, yearCount, currentYear) {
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
              <div class="count">${currentYear}年カウント数: ${yearCount}</div>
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
                      ${entry.link ? `<a href="${entry.link}" target="_blank">${entry.link}</a>` : '-'}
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