/**
 * Seasonal holiday configuration for eef.rs (2026/2027 winter season).
 * Automatically turns off festive visuals after Jan 14, 2027 (visible through Jan 14),
 * and hides the holiday working-hours notice once operations resume on Mon, Jan 11, 2027.
 */

export const HOLIDAY_SEASON_END = new Date(2027, 0, 14, 23, 59, 59, 999);
export const HOLIDAY_BREAK_NOTICE_END = new Date(2027, 0, 10, 23, 59, 59, 999);

export function isHolidaySeasonActive(now: Date = new Date()): boolean {
  return now.getTime() <= HOLIDAY_SEASON_END.getTime();
}

export function isHolidayBreakNoticeActive(now: Date = new Date()): boolean {
  return now.getTime() <= HOLIDAY_BREAK_NOTICE_END.getTime();
}
