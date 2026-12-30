import { getSyncOwner } from '@/lib/db';
import { planReminders } from '@/lib/reminderPlan';
import { useWorkoutStore } from '@/store/useWorkoutStore';
import * as Notifications from 'expo-notifications';
import { AppState, Platform } from 'react-native';

/**
 * 미리 7일치를 예약해놓고 알림 전송
 * 사용자가 앱을 켜서 들어올 때마다 갱신
 */

/* 앱 켜져 있을 때도 배너 표시 */
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

/* 오늘부터 7일치 알림 다시 예약 */
async function scheduleAll() {
  const { granted } = await Notifications.getPermissionsAsync();
  if (!granted) return;

  const state = useWorkoutStore.getState();
  const loggedIn = getSyncOwner() !== null; // 로그아웃하면 예약만 지움

  for (const { date, at, body } of planReminders(state, new Date())) {
    const id = `remind-${date}`;
    await Notifications.cancelScheduledNotificationAsync(id);
    if (!body || !loggedIn) continue;

    await Notifications.scheduleNotificationAsync({
      identifier: id,
      content: { title: '스탬핏', body },
      trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: at },
    });
  }
}

let queue: Promise<void> = Promise.resolve();

/* 한 번에 하나씩 예약 (겹치면 예전 시간·문구가 나중에 덮어쓸 수 있음) */
function reschedule() {
  queue = queue.then(scheduleAll).catch((e) => console.warn('알림 예약 실패', e));
  return queue;
}

/** 휴대폰에서 알림이 허용돼 있는지 */
export async function isReminderAllowed(): Promise<boolean> {
  return (await Notifications.getPermissionsAsync()).granted;
}

/** 알림 권한 요청 (아직 안 물어본 경우만), 알림을 보낼 수 있으면 true */
export async function requestReminderPermission(): Promise<boolean> {
  const { status, granted: alreadyGranted } = await Notifications.getPermissionsAsync();
  if (status !== 'undetermined') return alreadyGranted;

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: '운동 알림',
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  }

  const { granted } = await Notifications.requestPermissionsAsync();
  if (granted) await reschedule();
  return granted;
}

/** 기록·목표·싸이클·알림 설정이 바뀌거나 앱으로 돌아올 때마다 알림 다시 예약 */
export function startReminderSync() {
  const unsubscribe = useWorkoutStore.subscribe((state, prev) => {
    if (
      state.hydrated &&
      (state.logs !== prev.logs ||
        state.goalHistory !== prev.goalHistory ||
        state.cycle !== prev.cycle ||
        state.reminderHour !== prev.reminderHour ||
        state.reminderEnabled !== prev.reminderEnabled)
    ) {
      reschedule();
    }
  });
  const appState = AppState.addEventListener('change', (next) => {
    if (next === 'active' && useWorkoutStore.getState().hydrated) reschedule();
  });
  return () => {
    unsubscribe();
    appState.remove();
  };
}
