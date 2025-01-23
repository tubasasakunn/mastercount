/**
 * LINEのWebhookを処理
 * @param {Request} request
 * @param {Object} env
 * @returns {Promise<Response>}
 */
export async function handleWebhook(request, env) {
  // 署名の検証
  const signature = request.headers.get('x-line-signature');
  if (!signature) {
    return new Response('署名が見つかりません', { 
      status: 401,
      headers: { 'Content-Type': 'text/plain;charset=utf-8' }
    });
  }

  const body = await request.text();
  const events = JSON.parse(body).events;

  for (const event of events) {
    if (event.type === 'message' && event.message.type === 'text') {
      const userId = event.source.userId;
      const messageText = event.message.text;
      const isCountCommand = messageText.toLowerCase() === 'count';
      const link = isCountCommand ? null : messageText;

      try {
        // カウントアップとリンク追加
        await env.DB.prepare(`
          INSERT INTO user_info (userId, count)
          VALUES (?, 1)
          ON CONFLICT (userId) DO UPDATE
          SET count = count + 1
          WHERE userId = ?
        `).bind(userId, userId).run();

        // リンクテーブルに記録を追加
        await env.DB.prepare(`
          INSERT INTO link (userId, count, link) 
          VALUES (?, (SELECT count FROM user_info WHERE userId = ?), ?)
        `).bind(userId, userId, link).run();

        // 現在のカウント数とランキングを取得
        const userInfo = await env.DB.prepare(
          'SELECT name, count FROM user_info WHERE userId = ?'
        ).bind(userId).first();

        // トップ3のランキングを取得
        const rankings = await env.DB.prepare(`
          SELECT name, count 
          FROM user_info 
          ORDER BY count DESC 
          LIMIT 10
        `).all();

        // ランキングメッセージの作成
        const rankingMessage = rankings.results
          .map((user, index) => `${index + 1}位: ${user.name}(${user.count})`)
          .join('\n');

        // LINEメッセージAPIでリプライ
        const replyToken = event.replyToken;
        await fetch('https://api.line.me/v2/bot/message/reply', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${env.LINE_CHANNEL_ACCESS_TOKEN}`,
          },
          body: JSON.stringify({
            replyToken: replyToken,
            messages: [{
              type: 'text',
              text: `${userInfo.name}さんのカウント: ${userInfo.count}`
            },
            {
              type: 'text',
              text: `【現在のランキング】\n${rankingMessage}`
            }
          ]
          })
        });
      } catch (error) {
        console.error('データベース処理エラー:', error);
        continue;
      }
    }
  }

  return new Response('OK', { status: 200 });
}