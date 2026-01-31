import { createRankingPage } from '../templates/ranking';
import { nowJST } from '../utils/timeUtils';

/**
 * ランキングページを処理
 * @param {Request} request
 * @param {Object} env
 * @returns {Promise<Response>}
 */
export async function handleRanking(request, env) {
  try {
    const jstNow = nowJST();
    const currentYear = jstNow.getUTCFullYear();
    const lastYear = currentYear - 1;

    // 今年の開始日
    const currentYearStart = `${currentYear}-01-01 00:00:00`;
    // 前年の開始日
    const lastYearStart = `${lastYear}-01-01 00:00:00`;
    // 前年の同日（比較用）
    const month = String(jstNow.getUTCMonth() + 1).padStart(2, '0');
    const day = String(jstNow.getUTCDate()).padStart(2, '0');
    const lastYearSameDay = `${lastYear}-${month}-${day} 23:59:59`;

    // 今年のランキングデータを取得（linkテーブルから今年のカウントを集計）
    const rankings = await env.DB.prepare(`
      SELECT l.userId, u.name, COUNT(*) as count
      FROM link l
      JOIN user_info u ON l.userId = u.userId
      WHERE l.date >= ?
      GROUP BY l.userId
      ORDER BY count DESC
      LIMIT 100
    `).bind(currentYearStart).all();

    // 前年の1位を取得（前年全体）
    const lastYearChampion = await env.DB.prepare(`
      SELECT l.userId, u.name, COUNT(*) as count
      FROM link l
      JOIN user_info u ON l.userId = u.userId
      WHERE l.date >= ? AND l.date < ?
      GROUP BY l.userId
      ORDER BY count DESC
      LIMIT 1
    `).bind(lastYearStart, currentYearStart).first();

    // 前年の同期間ランキングを取得（比較用）
    const lastYearSamePeriodRankings = await env.DB.prepare(`
      SELECT l.userId, u.name, COUNT(*) as count
      FROM link l
      JOIN user_info u ON l.userId = u.userId
      WHERE l.date >= ? AND l.date <= ?
      GROUP BY l.userId
      ORDER BY count DESC
      LIMIT 10
    `).bind(lastYearStart, lastYearSameDay).all();

    // 上位10人のユーザーの時系列データを取得（今年のみ、年内カウント付き）
    const top10Users = rankings.results.slice(0, 10);
    let timeseriesData = { results: [] };
    if (top10Users.length > 0) {
      timeseriesData = await env.DB.prepare(`
        SELECT l.userId, l.date, u.name,
          ROW_NUMBER() OVER (PARTITION BY l.userId ORDER BY l.date ASC) as yearCount
        FROM link l
        JOIN user_info u ON l.userId = u.userId
        WHERE l.userId IN (${top10Users.map(() => '?').join(',')})
          AND l.date >= ?
        ORDER BY l.date
      `).bind(...top10Users.map(user => user.userId), currentYearStart).all();
    }

    // 前年1位の時系列データを取得（前年1/1〜前年同日）
    let lastYearChampionTimeseries = { results: [] };
    if (lastYearChampion) {
      lastYearChampionTimeseries = await env.DB.prepare(`
        SELECT l.userId, l.date, u.name,
          ROW_NUMBER() OVER (ORDER BY l.date ASC) as yearCount
        FROM link l
        JOIN user_info u ON l.userId = u.userId
        WHERE l.userId = ? AND l.date >= ? AND l.date <= ?
        ORDER BY l.date
      `).bind(lastYearChampion.userId, lastYearStart, lastYearSameDay).all();
    }

    return new Response(createRankingPage(
      rankings.results,
      timeseriesData.results,
      lastYearChampion,
      lastYearSamePeriodRankings.results,
      currentYear,
      lastYear,
      lastYearChampionTimeseries.results
    ), {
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