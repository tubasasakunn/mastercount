/**
 * 5分ごとに実行される送信ジョブ
 * @param {Object} env
 * @returns {Promise<void>}
 */
export async function pushMessageJob(env) {
  try {
    // 現在時刻を取得（yyyymmddhhmm形式）
    const now = new Date();
    const currentTime = formatDateToYYYYMMDDHHMM(now);
    
    console.log(`プッシュメッセージジョブ開始: ${currentTime}`);

    // 送信待ちメッセージを取得
    const pendingMessages = await env.DB.prepare(`
      SELECT id, userId, message
      FROM push_messages
      WHERE sendTime <= ? AND sentFlag = 0
      ORDER BY sendTime ASC
    `).bind(currentTime).all();

    console.log(`送信待ちメッセージ数: ${pendingMessages.results.length}`);

    // 各メッセージを送信
    for (const msg of pendingMessages.results) {
      try {
        // まず送信フラグを更新（重複送信防止）
        await env.DB.prepare(`
          UPDATE push_messages
          SET sentFlag = 1
          WHERE id = ?
        `).bind(msg.id).run();

        // LINE APIでプッシュメッセージを送信
        await sendPushMessage(env, msg.userId, msg.message);
        
        console.log(`メッセージ送信成功 - ID: ${msg.id}, User: ${msg.userId}`);
      } catch (error) {
        console.error(`メッセージ送信失敗 - ID: ${msg.id}, User: ${msg.userId}`, error);
        // エラーでも次のメッセージは処理を続ける
      }
    }

    console.log('プッシュメッセージジョブ完了');
  } catch (error) {
    console.error('プッシュメッセージジョブエラー:', error);
  }
}

/**
 * LINE APIでプッシュメッセージを送信
 * @param {Object} env
 * @param {string} userId
 * @param {string} message
 */
async function sendPushMessage(env, userId, message) {
  const response = await fetch('https://api.line.me/v2/bot/message/push', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${env.LINE_CHANNEL_ACCESS_TOKEN}`,
    },
    body: JSON.stringify({
      to: userId,
      messages: [{
        type: 'text',
        text: message
      }]
    })
  });

  if (!response.ok) {
    const errorData = await response.text();
    throw new Error(`LINE API エラー: ${response.status} - ${errorData}`);
  }
}

/**
 * 日付をyyyymmddhhmm形式にフォーマット（日本時間）
 * @param {Date} date
 * @returns {string}
 */
function formatDateToYYYYMMDDHHMM(date) {
  // 日本時間に変換
  const jstDate = new Date(date.getTime() + (9 * 60 * 60 * 1000));
  
  const year = jstDate.getUTCFullYear();
  const month = String(jstDate.getUTCMonth() + 1).padStart(2, '0');
  const day = String(jstDate.getUTCDate()).padStart(2, '0');
  const hours = String(jstDate.getUTCHours()).padStart(2, '0');
  const minutes = String(jstDate.getUTCMinutes()).padStart(2, '0');
  
  return `${year}${month}${day}${hours}${minutes}`;
}