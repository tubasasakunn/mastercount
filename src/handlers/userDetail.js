import { createUserDetailPage } from '../templates/userDetail';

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