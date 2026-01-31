import { SEARCH_KEYWORDS, ADULT_SITES, VIDEO_PERFORMERS, MANGA_AUTHORS, WORKS, CHARACTERS } from '../constants/adult';
import { createAdultTopPage, createKeywordsPage, createSitesPage } from '../templates/adult';

/**
 * アダルトサイト検索機能を処理
 * @param {Request} request
 * @param {Object} env
 * @returns {Promise<Response>}
 */
export async function handleAdult(request, env) {
  const url = new URL(request.url);
  const path = url.pathname;

  // トップページ
  if (path === '/adult' || path === '/adult/') {
    return new Response(createAdultTopPage(), {
      headers: { 'Content-Type': 'text/html;charset=utf-8' },
    });
  }

  // 検索ワード一覧ページ
  if (path === '/adult/keywords') {
    return new Response(createKeywordsPage(SEARCH_KEYWORDS, ADULT_SITES, VIDEO_PERFORMERS, MANGA_AUTHORS, WORKS, CHARACTERS), {
      headers: { 'Content-Type': 'text/html;charset=utf-8' },
    });
  }

  // サイト一覧ページ
  if (path === '/adult/sites') {
    return new Response(createSitesPage(ADULT_SITES), {
      headers: { 'Content-Type': 'text/html;charset=utf-8' },
    });
  }

  // 404
  return new Response('ページが見つかりません', {
    status: 404,
    headers: { 'Content-Type': 'text/plain;charset=utf-8' }
  });
}
