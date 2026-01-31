import { createUserDetailPage } from '../templates/userDetail';
import { nowJST } from '../utils/timeUtils';

/**
 * ユーザー詳細ページを処理
 * @param {Request} request
 * @param {Object} env
 * @returns {Promise<Response>}
 */
export async function handleUserDetail(request, env) {
  try {
    const userId = new URL(request.url).pathname.split('/')[2];
    if (!userId) {
      return new Response('ユーザーIDが必要です', {
        status: 400,
        headers: { 'Content-Type': 'text/plain;charset=utf-8' }
      });
    }

    const jstNow = nowJST();
    const currentYear = jstNow.getUTCFullYear();
    const currentYearStart = `${currentYear}-01-01 00:00:00`;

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

    // 今年のカウント数を取得
    const yearCount = await env.DB.prepare(`
      SELECT COUNT(*) as count
      FROM link
      WHERE userId = ? AND date >= ?
    `).bind(userId, currentYearStart).first();

    // 今年のリンク履歴を取得（nullのリンクは除外）
    const linkHistory = await env.DB.prepare(`
      SELECT count, link, date,
        ROW_NUMBER() OVER (ORDER BY date ASC) as yearCount
      FROM link
      WHERE userId = ? AND link IS NOT NULL AND date >= ?
      ORDER BY date DESC
      LIMIT 50
    `).bind(userId, currentYearStart).all();

    return new Response(createUserDetailPage(userInfo, linkHistory.results, yearCount.count, currentYear), {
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