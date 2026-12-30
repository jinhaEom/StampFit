import { formatHour } from '@/lib/date';
import { isReminderAllowed, requestReminderPermission } from '@/lib/reminder';
import { DEFAULT_REMINDER_HOUR } from '@/lib/reminderPlan';
import { toast } from '@/lib/toast';
import { useWorkoutStore } from '@/store/useWorkoutStore';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { AppState, Linking } from 'react-native';

/** 알림 켜고 끄기·시간 고르기 (휴대폰에서 알림이 꺼져 있으면 설정으로 안내) */
export function useReminderTime() {
  const hour = useWorkoutStore((s) => s.reminderHour) ?? DEFAULT_REMINDER_HOUR;
  const setReminderHour = useWorkoutStore((s) => s.setReminderHour);
  const enabled = useWorkoutStore((s) => s.reminderEnabled);
  const setReminderEnabled = useWorkoutStore((s) => s.setReminderEnabled);
  const [allowed, setAllowed] = useState(true); // 휴대폰의 알림 허용 여부
  const [sheetVisible, setSheetVisible] = useState(false);
  const [blockedVisible, setBlockedVisible] = useState(false); // 알림 권한 꺼짐 안내

  /* 화면에 들어오거나 휴대폰 설정에서 돌아오면 허용 여부 다시 확인 */
  useFocusEffect(
    useCallback(() => {
      const check = () =>
        isReminderAllowed()
          .then(setAllowed)
          .catch((e) => console.warn('알림 권한 확인 실패', e));
      check();
      const appState = AppState.addEventListener('change', (next) => {
        if (next === 'active') check();
      });
      return () => appState.remove();
    }, []),
  );

  const toggle = async (on: boolean) => {
    setReminderEnabled(on);
    if (!on) return;
    try {
      const granted = await requestReminderPermission();
      setAllowed(granted);
      if (!granted) setBlockedVisible(true);
    } catch (e) {
      console.warn('알림 권한 확인 실패', e);
      toast.error('알림을 켜지 못했어요');
    }
  };

  const pick = (next: number) => {
    setReminderHour(next);
    setSheetVisible(false);
    toast.done(`${formatHour(next)}에 알려드릴게요`);
  };

  const openSystemSettings = () => {
    setBlockedVisible(false);
    Linking.openSettings().catch((e) => console.warn('휴대폰 설정 열기 실패', e));
  };

  return {
    on: enabled && allowed, // 휴대폰에서 막혀 있으면 꺼짐으로 표시
    hour,
    sheetVisible,
    blockedVisible,
    toggle,
    openSheet: () => setSheetVisible(true),
    pick,
    closeSheet: () => setSheetVisible(false),
    closeBlocked: () => setBlockedVisible(false),
    openSystemSettings,
  };
}
