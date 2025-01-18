import { createRankingPage } from '../templates/ranking';

/**
 * ランキングページを処理
 * @param {Request} request
 * @param {Object} env
 * @returns {Promise<Response>}
 */
export async function handleRanking(request, env) {
  try {
    // ランキングデータを取得（userIdも含める）
    const rankings = await env.DB.prepare(`
      SELECT userId, name, count 
      FROM user_info 
      ORDER BY count DESC 
      LIMIT 100
    `).all();

    // 上位10人のユーザーの時系列データを取得
    const top10Users = rankings.results.slice(0, 10);
    const timeseriesData = await env.DB.prepare(`
      SELECT l.userId, l.count, l.date, u.name
      FROM link l
      JOIN user_info u ON l.userId = u.userId
      WHERE l.userId IN (${top10Users.map(() => '?').join(',')})
      ORDER BY l.date
    `).bind(...top10Users.map(user => user.userId)).all();

    return new Response(createRankingPage(rankings.results, timeseriesData.results), {
      headers: { 'Content-Type': 'text/html;charset=utf-8' },
    });
  } catch (error) {
    console.error('ランキング取得エラー:', error);
    return new Response('ランキングの取得中にエラーが発生しました', { 
      status: 500,
      headers: { 'Content-Type': 'text/plain;charset=utf-8' }
    });
  }
}