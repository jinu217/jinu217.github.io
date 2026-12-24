---
title: "Wheel of Fortune"
type: project
order: 6
layout: case-study
lang: ko
slug: wheel-of-fortune
permalink: /projects/wheel-of-fortune/
date: 2026-08-01
year: 2026
period: "2026.08 · 24시간"
image: "/images/projects/wheel-of-fortune.png"
thumbnail: "/images/projects/wheel-of-fortune.png"
cover: "/images/projects/wheel-of-fortune.png"
cover_alt: "전투, 상점, 랜덤 이벤트 노드가 연결된 턴제 로그라이크의 경로 선택 화면"
thumbnail_alt: "Wheel of Fortune의 이벤트 맵"
label: "담당 구현"
role: "4인 팀 · 메인 프로그래머"
technologies: [Unity, "C#", Windows]
code: "https://github.com/jinu217/Wheel-of-Fortune/tree/dev"
demo: ""
excerpt: "24시간 게임잼에서 첫 커밋 후 17시간 8분 만에 맵 선택부터 전투와 보상, 맵 복귀까지 이어지는 첫 버전을 완성했습니다."
resume_line: "Unity·C# / 턴제 로그라이크, 이벤트 맵과 룰렛, 보스 행동 데이터 호환"
pdf_start: 26
pdf_end: 26
appendix_start: 47
appendix_end: 47
---

## 24시간 안에 한 판을 끝까지 플레이하려면

교내 게임 개발 동아리의 4인 팀에서 턴제 로그라이크를 만들었습니다. 메인 프로그래머로 이벤트 맵, 10칸 룰렛, 전투와 보상, 상점과 여관을 맡았습니다. AI에 코드 구현을 맡기고 기능을 연결할 순서와 확인할 항목은 직접 정했습니다.

먼저 맵에서 경로를 고르고 전투와 보상을 거쳐 맵으로 돌아오는 흐름을 완성했습니다. 복귀할 때는 전투 전 위치와 완료한 이벤트를 복원해 다음 경로를 고를 수 있게 했습니다. Windows 빌드를 동아리에 공유했습니다.

- 8월 18일 14:46에 [첫 커밋](https://github.com/jinu217/Wheel-of-Fortune/commit/aa5b3e5e4f5bf2357e459cce54cfd28efb8b08d4)을 남겼습니다.
- 8월 19일 07:54에 [플레이 가능한 첫 버전](https://github.com/jinu217/Wheel-of-Fortune/commit/96b96b55ef231acb5d0cd37bad3dc4662a722780)을 완성했습니다. 첫 커밋부터 **17시간 8분**이 걸렸습니다.
- 8월 19일 12:22에 [당일 마지막 커밋](https://github.com/jinu217/Wheel-of-Fortune/commit/a889d301dbe54c3bf7428129a1f6205f098906f3)을 남겼습니다.

## 경로 선택과 룰렛 추첨

맵의 각 노드에는 이동할 수 있는 다음 노드만 인접 리스트로 기록했습니다. 상점과 여관을 한 유형으로 묶어 연속 배치를 막고, 전투와 랜덤 이벤트는 같은 유형이 최대 두 번까지만 이어지게 했습니다.

팀원이 기본 스크롤을 구현했습니다. 저는 노드 사이의 연결선을 그리고, 시작 위치에 맞춰 스크롤 범위를 조정한 뒤 자동 이동을 추가했습니다.

룰렛은 10칸 중 한 칸을 같은 확률로 뽑습니다. 같은 효과가 3칸이면 당첨 확률은 30%입니다. 회전하기 전에 결과 칸을 정하고, 목표 각도까지 회전한 뒤 결과를 전달합니다.

[경로 연결 조건](https://github.com/jinu217/Wheel-of-Fortune/blob/b05a9b3eefef31c69257533a6feb62cb88500aae/Assets/Scripts/Map/InGameEventNode.cs#L93-L110) · [노드 연결선](https://github.com/jinu217/Wheel-of-Fortune/blob/b05a9b3eefef31c69257533a6feb62cb88500aae/Assets/Scripts/Map/MapConnectionRenderer.cs#L68-L75) · [맵 스크롤](https://github.com/jinu217/Wheel-of-Fortune/blob/96b96b55ef231acb5d0cd37bad3dc4662a722780/Assets/Scripts/MapMouseScroll.cs#L34-L120) · [룰렛 추첨](https://github.com/jinu217/Wheel-of-Fortune/blob/b05a9b3eefef31c69257533a6feb62cb88500aae/Assets/Scripts/Roulette/RouletteController.cs#L333-L357)

## 보스 스킬을 추가해도 기존 행동이 바뀌지 않도록

게임잼 이후 8월 21일에 보스 행동을 확장하면서 같은 숫자가 두 가지 뜻으로 쓰이는 문제를 발견했습니다. 일반 몬스터 12종 중 11종이 비어 있는 행동 칸에 `4`를 저장했는데, 새 보스 데이터에서는 `4`가 세 번째 스킬을 뜻했습니다.

일반 몬스터의 `None`은 기존 값 4로 고정하고, 새 스킬에 5부터 7까지 배정했습니다. 보스 행동은 `switch`로 하나씩 변환해 `Skill3`의 값 4를 일반 행동의 값 5로 옮겼습니다. 기존 에셋을 다시 저장하지 않아도 네 번째 행동이 비어 있는 몬스터는 앞의 세 행동만 반복합니다.

[기존 몬스터 데이터](https://github.com/jinu217/Wheel-of-Fortune/blob/a889d301dbe54c3bf7428129a1f6205f098906f3/Assets/Data/Monsters/Monster1.asset#L28-L32) · [빈 행동 칸 처리](https://github.com/jinu217/Wheel-of-Fortune/blob/b05a9b3eefef31c69257533a6feb62cb88500aae/Assets/Scripts/Data/MonsterData.cs#L74-L103) · [행동 번호](https://github.com/jinu217/Wheel-of-Fortune/blob/b05a9b3eefef31c69257533a6feb62cb88500aae/Assets/Scripts/Battle/MonsterController.cs#L4-L14) · [보스 행동 변환](https://github.com/jinu217/Wheel-of-Fortune/blob/b05a9b3eefef31c69257533a6feb62cb88500aae/Assets/Scripts/Battle/MonsterController.cs#L329-L341)

## 작업 기록과 회고

맡은 기능이 늘수록 검수 시간이 부족했습니다. 다음 게임잼에서는 한 판을 끝까지 플레이하는 데 필요한 범위와 검수 시간을 함께 정해 두려고 합니다.

2026년 12월 24일 기준 `dev` 브랜치에서 병합을 제외한 15개 커밋 중 제 계정으로 작성한 커밋은 11개(73.3%)입니다. AI로 구현한 코드도 포함됩니다.
