import { getSession } from '../utils/session';

/**
 * ユーザー登録を処理
 * @param {Request} request
 * @param {Object} env
 * @returns {Promise<Response>}
 */
export async function handleRegister(request, env) {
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
    const name = formData.get('name');
    if (!name) {
      return new Response('ユーザー名が必要です', { 
        status: 400,
        headers: { 'Content-Type': 'text/plain;charset=utf-8' }
      });
    }

    // ユーザー情報を登録
    await env.DB.prepare(
      'INSERT INTO user_info (userId, name, count) VALUES (?, ?, 0)'
    ).bind(session.userId, name).run();

    const headers = new Headers();
    headers.append('Location', '/');
    return new Response(null, {
      status: 302,
      headers: headers
    });
  } catch (error) {
    console.error('ユーザー登録エラー:', error);
    return new Response('ユーザー登録中にエラーが発生しました', { 
      status: 500,
      headers: { 'Content-Type': 'text/plain;charset=utf-8' }
    });
  }
}