/**
 * リクエストからセッション情報を取得
 * @param {Request} request
 * @returns {Promise<Object|null>}
 */
export async function getSession(request) {
    const cookies = request.headers.get('Cookie') || '';
    const sessionCookie = cookies.split(';').find(c => c.trim().startsWith('session='));
    if (!sessionCookie) return null;
    
    try {
      return JSON.parse(decodeURIComponent(sessionCookie.split('=')[1]));
    } catch {
      return null;
    }
  }
  
  /**
   * セッションを設定してヘッダーを作成
   * @param {Object} session
   * @param {string} redirectPath
   * @returns {Headers}
   */
  export function createSessionHeaders(session, redirectPath) {
    const headers = new Headers();
    headers.append('Set-Cookie', `session=${JSON.stringify(session)}; Path=/; HttpOnly; Secure; SameSite=Lax`);
    if (redirectPath) {
      headers.append('Location', redirectPath);
    }
    return headers;
  }