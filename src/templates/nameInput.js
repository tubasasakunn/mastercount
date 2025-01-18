/**
 * 名前入力フォームのHTMLを生成
 * @returns {string}
 */
export function createNameInputForm() {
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