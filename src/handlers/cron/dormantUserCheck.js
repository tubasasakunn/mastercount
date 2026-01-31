import { DORMANT_CHECK_DAYS, DORMANT_DAY_MESSAGE_MAP } from '../../constants/messages';

/**
 * 毎日0時に実行される休眠ユーザーチェックジョブ
 * @param {Object} env
 * @returns {Promise<void>}
 */
export async function dormantUserCheckJob(env) {
  try {
    console.log('休眠ユーザーチェックジョブ開始');

    // 現在の日付を取得
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    // 各休眠日数についてチェック
    for (const days of DORMANT_CHECK_DAYS) {
      // 対象日を計算
      const targetDate = new Date(today);
      targetDate.setDate(targetDate.getDate() - days);
      const targetDateStr = formatDateToYYYYMMDD(targetDate);

      console.log(`${days}日間休眠のユーザーをチェック (最終活動日: ${targetDateStr})`);

      // 該当するユーザーを取得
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

      console.log(`${days}日間休眠ユーザー数: ${dormantUsers.results.length}`);

      // 各ユーザーに対してメッセージを挿入
      for (const user of dormantUsers.results) {
        const message = DORMANT_DAY_MESSAGE_MAP[days];
        // 今日の日本時間23時を計算
        const todayJST = new Date(now.getTime() + (9 * 60 * 60 * 1000));
        const today23JST = new Date(todayJST);
        today23JST.setUTCHours(23, 0, 0, 0);
        
        // UTC時刻に戻す
        const sendTimeUTC = new Date(today23JST.getTime() - (9 * 60 * 60 * 1000));
        const sendTime = formatDateToYYYYMMDDHHMM(sendTimeUTC); // 日本時間の夜11時に送信

        await env.DB.prepare(`
          INSERT INTO push_messages (userId, sendTime, message)
          VALUES (?, ?, ?)
        `).bind(user.userId, sendTime, message).run();

        console.log(`メッセージ挿入: User ${user.name} (${user.userId}) - ${days}日間休眠`);
      }
    }

    console.log('休眠ユーザーチェックジョブ完了');
  } catch (error) {
    console.error('休眠ユーザーチェックジョブエラー:', error);
  }
}

/**
 * 日付をYYYY-MM-DD形式にフォーマット
 * @param {Date} date
 * @returns {string}
 */
function formatDateToYYYYMMDD(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  
  return `${year}-${month}-${day}`;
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