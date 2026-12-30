import { addDays, parseDateStr, toDateStr, weekStart } from './date';
import { goalTargetForWeek } from './streak';
import type { Goal, WorkoutCycle, WorkoutLog } from './types';

/* 앞으로 며칠치 알림의 시각·문구 계산 (예약은 reminder.ts) */

export const DEFAULT_REMINDER_HOUR = 20; // 시간을 고르지 않았을 때 (저녁 8시)
const DAYS_AHEAD = 7; // 미리 예약하는 날 수

export interface ReminderInput {
  logs: WorkoutLog[];
  goalHistory: Goal[];
  cycle: WorkoutCycle | null;
  reminderHour: number | null; // 0~23 (고른 적 없으면 null)
  reminderEnabled: boolean; // 설정에서 끄면 false
}

export interface ReminderDay {
  date: string; // YYYY-MM-DD
  at: Date;
  body: string | null; // 안 보낼 날이면 null
}

/** 오늘부터 7일치 알림 */
export function planReminders(input: ReminderInput, now: Date): ReminderDay[] {
  const logDates = input.logs.map((l) => l.logDate);
  const today = toDateStr(now);
  return Array.from({ length: DAYS_AHEAD }, (_, i) => {
    const date = addDays(today, i);
    const at = parseDateStr(date);
    at.setHours(input.reminderHour ?? DEFAULT_REMINDER_HOUR, 0, 0, 0);
    return { date, at, body: input.reminderEnabled && at > now ? messageFor(date, logDates, input) : null };
  });
}

/* 그날 알림 문구 (안 보낼 날이면 null) */
function messageFor(date: string, logDates: string[], { goalHistory, cycle, reminderHour }: ReminderInput) {
  if (logDates.includes(date)) return null; // 이미 기록함

  const week = weekStart(date);
  const target = goalTargetForWeek(goalHistory, week);
  const left = target === null ? null : target - logDates.filter((d) => weekStart(d) === week).length;
  if (left !== null && left <= 0) return null; // 이번 주 달성

  /* 차례는 기록해야만 넘어가서, 앱을 안 연 날에도 지금 차례가 그날의 부위 */
  const step = cycle?.steps[cycle.currentIndex];
  const lines = [
    step && `오늘은 ${step.label} 차례예요.`,
    left !== null && `이번 주 목표까지 ${left}회 남았어요.`,
  ].filter(Boolean);
  if (lines.length > 0) return lines.join(' ');

  /* 싸이클도 목표도 없으면 시간을 직접 고른 사람에게만 */
  return reminderHour === null ? null : '오늘 운동했다면 기록을 남겨보세요.';
}
