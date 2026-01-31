/**
 * 休眠ユーザー向けのプッシュメッセージ定数
 */
export const DORMANT_USER_MESSAGES = {
  // 3日目のメッセージ
  DAY_3: `最近あんまりしてないのかな？
  そろそろ一発しよっか・・♡`,

  // 5日目のメッセージ
  DAY_5: `サボってるのかな？まとめてもいいからカウントしてみて♡
  私に早く見せて♡`,

  // 7日目のメッセージ
  DAY_7: `1週間我慢できて偉いね♡
  ご褒美に今日はしてみよっか♡`,

  // 14日目のメッセージ
  DAY_14: `カウントしなくなって2週間だね・・・
  お姉さんともう一回カウントしてみない？♡`,

  // 30日目のメッセージ
  DAY_30: `1ヶ月も我慢できて偉いね♡
  そろそろお姉さんと一緒にカウントしよ`
};

/**
 * 休眠日数とメッセージのマッピング
 */
export const DORMANT_DAY_MESSAGE_MAP = {
  3: DORMANT_USER_MESSAGES.DAY_3,
  5: DORMANT_USER_MESSAGES.DAY_5,
  7: DORMANT_USER_MESSAGES.DAY_7,
  14: DORMANT_USER_MESSAGES.DAY_14,
  30: DORMANT_USER_MESSAGES.DAY_30
};

/**
 * チェック対象の休眠日数リスト
 */
export const DORMANT_CHECK_DAYS = [3, 5, 7, 14, 30];

/**
 * カウント時のランダム返答メッセージ
 */
export const RANDOM_RESPONSE_MESSAGES = [
  '今日もちゃんと出来てえらいね♡',
  'よしよし♡気持ち良かったね♡',
  'いっぱい出た？♡',
  'もっと頑張れ♡頑張れ♡',
  'いっぱい出せて偉いね♡',
  'いっぱい出て可愛い♡',
  'もっと出せるよね？',
  '今日も頑張ったね♡',
  'お疲れ様♡',
];