import { handleWebhook } from './handlers/webhook';
import { handleCallback } from './handlers/callback';
import { handleMain } from './handlers/main';
import { handleRegister } from './handlers/register';
import { handleIncrement } from './handlers/increment';
import { handleRanking } from './handlers/ranking';
import { handleUserDetail } from './handlers/userDetail';
import { handleAdult } from './handlers/adult';
import { pushMessageJob } from './handlers/cron/pushMessage';
import { dormantUserCheckJob } from './handlers/cron/dormantUserCheck';
import { reportError } from './error-log';

export default {
  async fetch(request, env, ctx) {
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

      // アダルトサイト検索
      if (path.startsWith('/adult')) {
        return handleAdult(request, env);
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
      reportError(ctx, 'UnhandledError', error);
      return new Response('サーバーエラーが発生しました', {
        status: 500,
        headers: { 'Content-Type': 'text/plain;charset=utf-8' }
      });
    }
  },
  
  async scheduled(event, env, ctx) {
    console.log(`Cron実行: ${event.cron}`);
    
    // 現在時刻を日本時間で取得
    const now = new Date();
    const jstNow = new Date(now.getTime() + (9 * 60 * 60 * 1000));
    const hours = jstNow.getUTCHours();
    const minutes = jstNow.getUTCMinutes();
    
    console.log(`現在時刻 (JST): ${hours}:${minutes}`);
    
    // 常にプッシュメッセージ送信ジョブを実行
    // waitUntil に渡した Promise の失敗は握り潰されるので、ここで拾って記録する
    ctx.waitUntil(
      pushMessageJob(env).catch((err) => reportError(ctx, 'PushMessageJobError', err))
    );

    // 日本時間の0時0分〜0時4分の場合は休眠ユーザーチェックも実行
    if (hours === 0 && minutes >= 0 && minutes < 5) {
      console.log('日本時間0時のため休眠ユーザーチェックを実行');
      ctx.waitUntil(
        dormantUserCheckJob(env).catch((err) => reportError(ctx, 'DormantUserCheckJobError', err))
      );
    }
  },
};