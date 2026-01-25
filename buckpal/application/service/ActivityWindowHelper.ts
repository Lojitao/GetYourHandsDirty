const ACTIVITY_WINDOW_DAYS = 10;
const MS_PER_DAY = 24 * 60 * 60 * 1000;

// 計算活動視窗的基準日期（往回 10 天）。
export function getBaselineDate(): Date {
  return new Date(Date.now() - ACTIVITY_WINDOW_DAYS * MS_PER_DAY);
}
