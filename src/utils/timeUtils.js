/**
 * 時刻関連のユーティリティ関数
 */

/**
 * UTCの日時を日本時間(JST)に変換
 * @param {Date} date - UTC日時
 * @returns {Date} - JST日時
 */
export function toJST(date) {
  return new Date(date.getTime() + (9 * 60 * 60 * 1000));
}

/**
 * 現在時刻を日本時間で取得
 * @returns {Date} - 現在のJST日時
 */
export function nowJST() {
  return toJST(new Date());
}

/**
 * 日本時間の日付をyyyymmddhhmm形式にフォーマット
 * @param {Date} date - 日付（UTCまたはJST）
 * @param {boolean} isAlreadyJST - すでにJSTに変換済みかどうか
 * @returns {string} - yyyymmddhhmm形式の文字列
 */
export function formatDateToYYYYMMDDHHMM(date, isAlreadyJST = false) {
  const jstDate = isAlreadyJST ? date : toJST(date);
  
  const year = jstDate.getUTCFullYear();
  const month = String(jstDate.getUTCMonth() + 1).padStart(2, '0');
  const day = String(jstDate.getUTCDate()).padStart(2, '0');
  const hours = String(jstDate.getUTCHours()).padStart(2, '0');
  const minutes = String(jstDate.getUTCMinutes()).padStart(2, '0');
  
  return `${year}${month}${day}${hours}${minutes}`;
}

/**
 * 日本時間の日付をYYYY-MM-DD形式にフォーマット
 * @param {Date} date - 日付（UTCまたはJST）
 * @param {boolean} isAlreadyJST - すでにJSTに変換済みかどうか
 * @returns {string} - YYYY-MM-DD形式の文字列
 */
export function formatDateToYYYYMMDD(date, isAlreadyJST = false) {
  const jstDate = isAlreadyJST ? date : toJST(date);
  
  const year = jstDate.getUTCFullYear();
  const month = String(jstDate.getUTCMonth() + 1).padStart(2, '0');
  const day = String(jstDate.getUTCDate()).padStart(2, '0');
  
  return `${year}-${month}-${day}`;
}