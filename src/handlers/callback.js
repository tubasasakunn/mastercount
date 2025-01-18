import { createSessionHeaders } from '../utils/session';

/**
 * LINE認証コールバックを処理
 * @param {Request} request
 * @param {Object} env
 * @returns {Promise<Response>}
 */
export async function handleCallback(request, env) {
  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  if (!code) {
    return new Response('認証コードがありません', { 
      status: 400,
      headers: { 'Content-Type': 'text/plain;charset=utf-8' }
    });
  }

  try {
    // アクセストークンを取得
    const tokenResponse = await fetch('https://api.line.me/oauth2/v2.1/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        code,
        redirect_uri: env.LINE_CALLBACK_URL,
        client_id: env.LINE_CHANNEL_ID,
        client_secret: env.LINE_CHANNEL_SECRET,
      }),
    });

    const tokenData = await tokenResponse.json();
    if (!tokenData.access_token) {
      return new Response('アクセストークンの取得に失敗しました', { 
        status: 500,
        headers: { 'Content-Type': 'text/plain;charset=utf-8' }
      });
    }

    // ユーザープロフィールを取得
    const profileResponse = await fetch('https://api.line.me/v2/profile', {
      headers: { 'Authorization': `Bearer ${tokenData.access_token}` },
    });

    const profile = await profileResponse.json();
    if (!profile.userId) {
      return new Response('プロフィールの取得に失敗しました', { 
        status: 500,
        headers: { 'Content-Type': 'text/plain;charset=utf-8' }
      });
    }

    // セッションを設定して/にリダイレクト
    const session = { userId: profile.userId };
    return new Response(null, {
      status: 302,
      headers: createSessionHeaders(session, '/')
    });

  } catch (error) {
    console.error('LINE認証エラー:', error);
    return new Response('LINE認証処理中にエラーが発生しました', { 
      status: 500,
      headers: { 'Content-Type': 'text/plain;charset=utf-8' }
    });
  }
}