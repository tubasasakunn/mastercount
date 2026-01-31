import { getSession } from '../utils/session';
import { createNameInputForm } from '../templates/nameInput';
import { createMainPage } from '../templates/main';
import { nowJST } from '../utils/timeUtils';

/**
 * メインページを処理
 * @param {Request} request
 * @param {Object} env
 * @returns {Promise<Response>}
 */
export async function handleMain(request, env) {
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
    const jstNow = nowJST();
    const currentYear = jstNow.getUTCFullYear();
    const currentYearStart = `${currentYear}-01-01 00:00:00`;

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

    // 今年のカウント数を取得
    const yearCount = await env.DB.prepare(`
      SELECT COUNT(*) as count
      FROM link
      WHERE userId = ? AND date >= ?
    `).bind(session.userId, currentYearStart).first();

    // 今年のリンク履歴を取得（nullのリンクは除外）
    const linkHistory = await env.DB.prepare(`
      SELECT count, link, date,
        ROW_NUMBER() OVER (ORDER BY date ASC) as yearCount
      FROM link
      WHERE userId = ? AND link IS NOT NULL AND date >= ?
      ORDER BY date DESC
      LIMIT 50
    `).bind(session.userId, currentYearStart).all();

    // メインページを表示
    return new Response(createMainPage(userInfo, linkHistory.results, yearCount.count, currentYear), {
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