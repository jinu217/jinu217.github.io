---
title: "컴공과 키우기"
type: project
order: 7
layout: case-study
lang: ko
slug: computer-science-growth
commit_record: { date: "2026.12.24", branch: "dev", mine: 42, total: 122 }
permalink: /projects/computer-science-growth/
date: 2025-11-15
last_modified_at: 2026-12-25
year: 2025
period: "2025.08–11"
image: "/images/projects/computer-science-growth.png"
thumbnail: "/images/projects/computer-science-growth.png"
cover: "/images/projects/computer-science-growth.png"
cover_width: 597
cover_height: 614
cover_alt: "컴공과 키우기의 타이틀과 게임 시작 전 이야기를 보여 주는 화면"
thumbnail_alt: "컴공과 키우기 타이틀과 도입부"
label: "담당 구현"
role: "7인 팀 · PM 겸 프로그래머"
technologies: [Unity, "C#", Android]
code: "https://github.com/jinu217/MiniGame_2025_2/tree/dev"
demo: ""
excerpt: "학교 축제에서 시연한 Android 탄막 게임입니다. 팀 일정을 조율하고 2~5스테이지 보스의 발사 패턴을 구현했습니다."
resume_line: "Unity·C# / 보스별 탄막 패턴 구현, 학교 축제 시연 후 난이도 조정"
pdf_start: 27
pdf_end: 28
---

교내 게임 개발 동아리에서 기획자 1명, 개발자 4명, 디자이너 2명이 팀을 꾸렸습니다. 저는 PM 겸 프로그래머로 일정과 역할을 조율했습니다. 전체 PR 20건 중 [보스 개발](https://github.com/jinu217/MiniGame_2025_2/pull/18)을 포함해 17건을 제가 올렸고, 그중 16건이 병합됐습니다.

팀은 2025년 8월부터 11월까지 게임을 개발했고, 학교 축제에서 시연한 뒤 2026년 2월까지 피드백을 반영했습니다.

## 플레이어 방향을 중심으로 펼치는 부채꼴 탄막

2스테이지 보스는 플레이어를 향해 20° 범위로 탄을 펼쳐 쏩니다. 부채꼴 양 끝을 포함해 다섯 발을 고르게 배치하면 탄 사이에 네 구간이 생깁니다. 전체 각도 <span class="nowrap">20°를</span> 네 구간으로 나누면 발사 각도는 <span class="nowrap">5°씩</span> 차이 납니다.

**20° ÷ (5 − 1) = 5° 간격**

보스가 플레이어를 바라보는 방향을 <span class="nowrap">0°로</span> 잡고 −10°, −5°, 0°, 5°, <span class="nowrap">10°로</span> 동시에 발사합니다. 2스테이지 혼합 구간에서는 직선 연사 두 번과 이 부채꼴 사격 한 번을 반복합니다.

[발사 방향 계산](https://github.com/jinu217/MiniGame_2025_2/blob/c27a1250ea92c0ba11b0a28b70a47c4098bfa146/Assets/Scripts/Boss/Boss_Stage2.cs#L40-L69) · [2스테이지 프리팹](https://github.com/jinu217/MiniGame_2025_2/blob/c27a1250ea92c0ba11b0a28b70a47c4098bfa146/Assets/Prefabs/BossPrefabs/Boss2_test.prefab#L107-L110)

## 보스별 패턴 조합

페이즈별 기본 발사 간격과 탄속은 `ScriptableObject`인 `BossConfig`에 저장했습니다. 부채꼴의 탄 수와 전체 각도, 반복 횟수는 보스별 프리팹에서 조정했습니다. 탄의 크기와 속도를 바꾸는 동작은 컴포넌트로 분리해 여러 패턴에서 재사용했습니다.

3스테이지 후반에는 점점 커지며 빨라지는 탄을 네 발씩 쏩니다. 연사 간격을 두 번은 짧게, 세 번째는 길게 설정하고 이 순서를 반복했습니다.

4·5스테이지 보스는 부채꼴 사격을 두 번 연달아 씁니다. 다섯 발을 <span class="nowrap">25°로</span> 펼치므로 탄 사이 간격은 <span class="nowrap">6.25°입니다</span>. 5스테이지에서는 작아지는 탄과 커지는 탄을 네 발씩 번갈아 쏘다가 다음 구간에서 부채꼴 사격에도 같은 크기 변화를 적용합니다.

[페이즈 설정](https://github.com/jinu217/MiniGame_2025_2/blob/c27a1250ea92c0ba11b0a28b70a47c4098bfa146/Assets/Scripts/BossConfig.cs#L16-L30) · [3스테이지 연사](https://github.com/jinu217/MiniGame_2025_2/blob/c27a1250ea92c0ba11b0a28b70a47c4098bfa146/Assets/Scripts/Boss/Boss_Stage3.cs#L29-L60) · [4스테이지 프리팹](https://github.com/jinu217/MiniGame_2025_2/blob/c27a1250ea92c0ba11b0a28b70a47c4098bfa146/Assets/Prefabs/BossPrefabs/Boss4_test.prefab#L117-L120) · [5스테이지 프리팹](https://github.com/jinu217/MiniGame_2025_2/blob/c27a1250ea92c0ba11b0a28b70a47c4098bfa146/Assets/Prefabs/BossPrefabs/Boss5_test.prefab#L111-L129) · [5스테이지 패턴](https://github.com/jinu217/MiniGame_2025_2/blob/c27a1250ea92c0ba11b0a28b70a47c4098bfa146/Assets/Scripts/Boss/Boss_Stage5.cs#L124-L224)

## 학교 축제 시연 이후의 조정

기획 담당자의 의견에 따라 팀은 스테이지 제한 시간을 두 차례 줄였습니다. 처음에는 140초였고, [2026년 1월 19일에는 90초](https://github.com/jinu217/MiniGame_2025_2/commit/5e7d77ce36a0e45a116e81079c65e090505d7106), [2월 2일에는 75초](https://github.com/jinu217/MiniGame_2025_2/blob/a0755cedc25c4c5e54d995f787c94400350d1486/Assets/Scripts/UI/TimerTest.cs#L10)로 조정했습니다. 보스의 체력과 탄 한 발의 피해량도 낮췄습니다.
