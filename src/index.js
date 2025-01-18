import { handleWebhook } from './handlers/webhook';
import { handleCallback } from './handlers/callback';
import { handleMain } from './handlers/main';
import { handleRegister } from './handlers/register';
import { handleIncrement } from './handlers/increment';
import { handleRanking } from './handlers/ranking';
import { handleUserDetail } from './handlers/userDetail';

export default {
  async fetch(request, env) {
    try {
      const url = new URL(request.url);
      const path = url.pathname;

      // LINE Webhook
      if (path === '/webhook' && request.method === 'POST') {
        return handleWebhook(request, env);
      }

      // LINE認証コールバック
      if (path === '/callback') {
        return handleCallback(request, env);
      }

      // メインページ
      if (path === '/' || path === '') {
        return handleMain(request, env);
      }

      // ユーザー名登録
      if (path === '/register-name' && request.method === 'POST') {
        return handleRegister(request, env);
      }

      // カウントアップとリンク追加
      if (path === '/increment' && request.method === 'POST') {
        return handleIncrement(request, env);
      }

      // ランキングページ
      if (path === '/ranking') {
        return handleRanking(request, env);
      }

      // ユーザー詳細ページ
      if (path.startsWith('/user/')) {
        return handleUserDetail(request, env);
      }

      // 404 Not Found
      return new Response('ページが見つかりません', { 
        status: 404,
        headers: { 'Content-Type': 'text/plain;charset=utf-8' }
      });

    } catch (error) {
      console.error('一般エラー:', error);
      return new Response('サーバーエラーが発生しました', { 
        status: 500,
        headers: { 'Content-Type': 'text/plain;charset=utf-8' }
      });
    }
  },
};