import { BottomSheet } from '@/components/BottomSheet';
import { formatHour } from '@/lib/date';
import { Pressable, Text, View } from 'react-native';

interface Props {
  visible: boolean;
  hour: number; // 0~23
  onPick: (hour: number) => void;
  onClose: () => void;
}

const HALVES = [
  { label: '오전', start: 0 },
  { label: '오후', start: 12 },
];

/** 알림 시간 고르기 (정각만) */
export function ReminderTimeSheet({ visible, hour, onPick, onClose }: Props) {
  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      title="몇 시에 알려드릴까요?"
      description="싸이클을 정해두면 오늘 할 부위도 알려드려요"
    >
      {HALVES.map(({ label, start }) => (
        <View key={label} className="mb-[16px]">
          <Text className="mb-[8px] text-[13px] font-medium text-subText1">{label}</Text>
          {[start, start + 6].map((rowStart) => (
            <View key={rowStart} className="mb-[8px] flex-row gap-[8px]">
              {Array.from({ length: 6 }, (_, i) => rowStart + i).map((h) => {
                const selected = h === hour;
                return (
                  <Pressable
                    key={h}
                    accessibilityRole="button"
                    accessibilityLabel={formatHour(h)}
                    accessibilityState={{ selected }}
                    className={`h-[44px] flex-1 items-center justify-center rounded-[12px] ${selected ? 'bg-main' : 'bg-cardSelected'}`}
                    onPress={() => onPick(h)}
                  >
                    <Text className={`text-[14px] ${selected ? 'font-semibold text-textOnMain' : 'text-mainText'}`}>
                      {h % 12 || 12}시
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          ))}
        </View>
      ))}
    </BottomSheet>
  );
}
