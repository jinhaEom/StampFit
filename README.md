<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/images/stampfit-wordmark.png" />
  <img src="./docs/wordmark-light.png" width="320" alt="StampFit" />
</picture>

<br />
<br />

**세트·무게 없이, 운동한 날 도장 하나 찍는 운동 캘린더**

부위와 시간만 골라 간단하게 기록하고, 기록이 쌓이면 잔디처럼 캘린더가 채워집니다.

<br />

![Expo](https://img.shields.io/badge/Expo_SDK-57-000020?style=flat-square&logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React_Native-0.86-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?style=flat-square&logo=typescript&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-Local_DB-003B57?style=flat-square&logo=sqlite&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Auth_%7C_DB-3ECF8E?style=flat-square&logo=supabase&logoColor=white)
![Platform](https://img.shields.io/badge/Platform-iOS_%7C_Android-lightgrey?style=flat-square)

<br />

<img src="./docs/banner.png" width="820" alt="스탬핏 배너" />

</div>

<br />

## 소개

운동 기록 앱은 대부분 세트, 무게, 횟수까지 입력해야 해서 며칠 쓰다 보면 기록 자체가 귀찮아집니다.
스탬핏은 **"오늘 운동했는지"** 에만 집중합니다. 운동한 부위와 시간만 고르면 기록이 끝나고, 그날 캘린더에 도장이 찍힙니다.

<br />

## 주요 기능

### 1. 간단 기록과 도장

<p align="center">
  <img src="./docs/captioned/record.png" width="220" />&nbsp;&nbsp;
  <img src="./docs/captioned/record-done.png" width="220" />
</p>

- 부위를 고르고 부위마다 시간만 정하면 기록이 끝납니다.
- 저장하는 순간 그날 캘린더에 도장이 찍히는 효과가 나옵니다.

### 2. 홈 — 주간 목표와 연속 달성

<p align="center">
  <img src="./docs/captioned/home.png" width="200" />&nbsp;&nbsp;
  <img src="./docs/captioned/home-done.png" width="200" />&nbsp;&nbsp;
  <img src="./docs/captioned/goal.png" width="200" />&nbsp;&nbsp;
  <img src="./docs/captioned/cycle.png" width="200" />
</p>

- 주 N회 목표를 정하면 목표를 채운 주가 몇 주 연속인지 보여줍니다.
- 운동 싸이클(예: 하체 → 가슴 → 등)을 정해두면 기록할 때마다 오늘 할 운동을 알려줍니다.
- 기록이 없는 날에는 오늘 할 부위와 이번 주 목표까지 남은 횟수를 알림으로 알려줍니다. 설정에서 알림을 끄거나 시간을 정각 단위로 고를 수 있고, 기본은 저녁 8시입니다.

### 3. 캘린더 · 히트맵 · 통계

<p align="center">
  <img src="./docs/captioned/calendar.png" width="220" />&nbsp;&nbsp;
  <img src="./docs/captioned/heatmap.png" width="220" />&nbsp;&nbsp;
  <img src="./docs/captioned/stats.png" width="220" />
</p>

- **캘린더**: 날짜를 누르면 그날 기록을 보고 수정·삭제할 수 있습니다.
- **히트맵**: 1년치 기록을 깃허브 잔디처럼, 운동량이 많은 날일수록 진하게 표시됩니다.
- **통계**: 한 달 운동 횟수와 지난달 비교, 주별 목표 달성, 많이 한 부위를 보여줍니다.

### 4. 부위 관리

<p align="center">
  <img src="./docs/captioned/parts.png" width="220" />&nbsp;&nbsp;
  <img src="./docs/captioned/parts-edit.png" width="220" />
</p>

- 기본 7개 부위에 원하는 부위를 추가할 수 있고, 안 쓰는 부위는 꺼서 숨길 수 있습니다.
- 밀어서 삭제하고, 편집 모드에서 끌어서 순서를 바꿀 수 있습니다.

### 5. 홈 화면 위젯

<p align="center">
  <img src="./docs/captioned/widget1.png" width="220" />&nbsp;&nbsp;
  <img src="./docs/captioned/widget2.png" width="220" />
</p>

- 앱을 열지 않고도 연속 달성 주, 오늘 기록 여부, 다음 운동을 확인할 수 있습니다.
- iOS와 Android 모두 지원하며, Android 위젯은 Kotlin + Jetpack Glance로 직접 구현했습니다.

### 6. 로그인 · 계정

<p align="center">
  <img src="./docs/captioned/login.png" width="220" />&nbsp;&nbsp;
  <img src="./docs/captioned/settings.png" width="220" />
</p>

- Apple, Google, 이메일로 로그인할 수 있고, 이메일 계정은 비밀번호 재설정을 지원합니다.
- 기록은 기기에 먼저 저장된 뒤 계정으로 동기화되어, 오프라인에서도 쓸 수 있습니다.

<br />

## 기술 스택

| 구분 | 사용 기술 |
| --- | --- |
| Framework | Expo SDK 57, React Native 0.86, TypeScript |
| Navigation | Expo Router (iOS는 NativeTabs로 네이티브 탭 바 사용) |
| Styling | NativeWind (Tailwind CSS) |
| State | Zustand |
| Local DB | expo-sqlite |
| Backend | Supabase |
| Animation | React Native Reanimated, react-native-svg |
| Widget | iOS: expo-widgets + @expo/ui (SwiftUI) / Android: Jetpack Glance (Kotlin) |
| 기타 | expo-notifications, expo-haptics, burnt, react-native-draggable-flatlist |

<br />

