---
title: "컴공과 키우기"
type: project
order: 7
layout: case-study
lang: ko
slug: computer-science-growth
permalink: /projects/computer-science-growth/
date: 2025-11-15
year: 2025
period: "2025.08–11 개발"
image: "/images/projects/computer-science-growth.png"
thumbnail: "/images/projects/computer-science-growth.png"
cover: "/images/projects/computer-science-growth.png"
cover_alt: "컴공과 키우기의 타이틀과 게임 시작 전 이야기를 보여 주는 화면"
thumbnail_alt: "컴공과 키우기 타이틀과 도입부"
label: "담당 구현"
role: "7인 팀 · PM 겸 프로그래머"
technologies: [Unity, "C#", Android, ScriptableObject]
code: "https://github.com/jinu217/MiniGame_2025_2/tree/dev"
demo: ""
excerpt: "7인 팀에서 일정을 조율하고 2~5스테이지 보스의 탄막 패턴을 구현했습니다. 학교 축제에서 Android 빌드를 시연한 뒤 전투 난이도를 조정했습니다."
resume_line: "Unity·C# / PM, 보스 탄막 패턴, 학교 축제 시연과 후속 밸런스 조정"
pdf_start: 27
pdf_end: 28
---

## 프로젝트와 담당 범위

교내 게임 개발 동아리에서 기획자 1명, 개발자 4명, 디자이너 2명이 함께 만든 Android 탄막 게임입니다. 2025년 8월부터 11월까지 PM 겸 프로그래머로 팀의 작업 범위와 일정을 조율하고 2~5스테이지 보스의 발사 패턴을 구현했습니다. 학교 축제에서 시연한 뒤 2026년 2월까지 기획 담당자의 피드백을 반영했습니다.

## 플레이어 방향을 중심으로 펼치는 부채꼴 탄막

플레이어를 향한 방향을 0°로 잡고 양쪽 끝에도 한 발씩 배치했습니다. 탄이 두 발 이상이면 전체 각도를 탄 수에서 1을 뺀 값으로 나눕니다. 2스테이지에서 다섯 발을 20°로 펼치면 탄 사이에 네 구간이 생깁니다.

**20° ÷ (5 − 1) = 5° 간격**

−10°, −5°, 0°, 5°, 10° 방향으로 동시에 쏩니다. 2스테이지 혼합 구간에서는 직선 연사 두 번과 이 부채꼴 사격 한 번을 반복합니다.

[발사 방향 계산](https://github.com/jinu217/MiniGame_2025_2/blob/c27a1250ea92c0ba11b0a28b70a47c4098bfa146/Assets/Scripts/Boss/Boss_Stage2.cs#L40-L69) · [2스테이지 프리팹](https://github.com/jinu217/MiniGame_2025_2/blob/c27a1250ea92c0ba11b0a28b70a47c4098bfa146/Assets/Prefabs/BossPrefabs/Boss2_test.prefab#L107-L110)

## 보스별 패턴 조합

페이즈에 따른 발사 주기와 탄속은 `ScriptableObject`에서 조정합니다. 부채꼴의 탄 수와 전체 각도, 반복 횟수는 각 보스의 프리팹에 저장했습니다. 탄의 크기와 속도를 바꾸는 동작은 컴포넌트로 분리해 여러 패턴에서 재사용했습니다.

4·5스테이지에서는 다섯 발을 25°로 펼쳐 6.25° 간격으로 발사하고, 부채꼴 사격을 두 번 연속 사용합니다. 5스테이지는 작아지는 탄과 커지는 탄을 네 발씩 번갈아 쏘다가 다음 구간에서는 부채꼴 사격에도 같은 크기 변화를 적용합니다.

[페이즈 설정](https://github.com/jinu217/MiniGame_2025_2/blob/c27a1250ea92c0ba11b0a28b70a47c4098bfa146/Assets/Scripts/Boss/BossBase.cs#L59-L65) · [4스테이지 프리팹](https://github.com/jinu217/MiniGame_2025_2/blob/c27a1250ea92c0ba11b0a28b70a47c4098bfa146/Assets/Prefabs/BossPrefabs/Boss4_test.prefab#L117-L120) · [5스테이지 프리팹](https://github.com/jinu217/MiniGame_2025_2/blob/c27a1250ea92c0ba11b0a28b70a47c4098bfa146/Assets/Prefabs/BossPrefabs/Boss5_test.prefab#L111-L129) · [5스테이지 패턴](https://github.com/jinu217/MiniGame_2025_2/blob/c27a1250ea92c0ba11b0a28b70a47c4098bfa146/Assets/Scripts/Boss/Boss_Stage5.cs#L124-L224)

## 학교 축제 시연 이후의 조정

기획 담당자의 피드백을 받아 팀에서 스테이지 제한 시간을 140초에서 [2026년 1월 19일에 90초](https://github.com/jinu217/MiniGame_2025_2/commit/5e7d77ce36a0e45a116e81079c65e090505d7106), [2월 2일에 75초](https://github.com/jinu217/MiniGame_2025_2/blob/a0755cedc25c4c5e54d995f787c94400350d1486/Assets/Scripts/UI/TimerTest.cs#L10)로 줄였습니다. 보스 체력과 탄의 피해량도 낮췄습니다.

전체 PR 20건 중 제가 작성한 PR은 [보스 개발 PR](https://github.com/jinu217/MiniGame_2025_2/pull/18)을 포함해 17건이며 그중 16건이 병합됐습니다. 2026년 12월 24일 기준 `dev` 브랜치에서 병합을 제외한 122개 커밋 중 제 계정으로 작성한 커밋은 42개(34.4%)입니다.
