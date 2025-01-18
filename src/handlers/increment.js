import { getSession } from '../utils/session';

/**
 * カウントアップとリンク追加を処理
 * @param {Request} request
 * @param {Object} env
 * @returns {Promise<Response>}
 */
export async function handleIncrement(request, env) {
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
    .run()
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