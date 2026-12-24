---
title: "Wheel of Fortune"
type: project
order: 6
layout: case-study
lang: ko
slug: wheel-of-fortune
commit_record: { date: "2026.12.24", branch: "dev", mine: 11, total: 15, ai: true }
permalink: /projects/wheel-of-fortune/
date: 2026-08-01
last_modified_at: 2026-12-25
year: 2026
period: "2026.08 · 24시간"
image: "/images/projects/wheel-of-fortune.png"
thumbnail: "/images/projects/wheel-of-fortune.png"
cover: "/images/projects/wheel-of-fortune.png"
cover_width: 862
cover_height: 539
cover_alt: "전투, 상점, 랜덤 이벤트 노드가 연결된 턴제 로그라이크의 경로 선택 화면"
thumbnail_alt: "Wheel of Fortune의 이벤트 맵"
label: "담당 구현"
role: "4인 팀 · 메인 프로그래머"
technologies: [Unity, "C#", Windows]
code: "https://github.com/jinu217/Wheel-of-Fortune/tree/dev"
demo: ""
excerpt: "24시간 게임잼에서 턴제 로그라이크를 만들었습니다. 한 판을 끝까지 플레이할 수 있도록 경로 선택과 전투, 보상, 맵 복귀를 먼저 연결했습니다."
resume_line: "Unity·C# / 24시간 게임잼에서 이벤트 맵과 룰렛, 전투와 보상 구현"
pdf_start: 26
pdf_end: 26
appendix_start: 47
appendix_end: 47
---

## 24시간 안에 한 판을 끝까지 플레이하려면

교내 게임 개발 동아리에서 네 명이 팀을 꾸렸습니다. 저는 메인 프로그래머로 이벤트 맵, 10칸 룰렛, 전투와 보상, 상점과 여관을 맡았습니다. 제가 기능을 연결할 순서와 테스트할 항목을 정하고 코드 구현은 AI에 맡겼습니다.

맵에서 길을 고르고 전투를 치른 뒤 보상을 받아 맵으로 돌아오는 흐름부터 완성했습니다. 돌아오자마자 다음 길을 고를 수 있도록 전투 전 위치와 완료한 이벤트를 복원했습니다. 첫 버전은 Windows용으로 빌드해 동아리원들과 공유했습니다.

- 8월 18일 14:46 · [첫 커밋](https://github.com/jinu217/Wheel-of-Fortune/commit/aa5b3e5e4f5bf2357e459cce54cfd28efb8b08d4)
- 8월 19일 07:54 · 첫 커밋 후 **17시간 8분** 만에 [플레이 가능한 버전 완성](https://github.com/jinu217/Wheel-of-Fortune/commit/96b96b55ef231acb5d0cd37bad3dc4662a722780)
- 8월 19일 12:22 · [당일 마지막 커밋](https://github.com/jinu217/Wheel-of-Fortune/commit/a889d301dbe54c3bf7428129a1f6205f098906f3)

## 경로 선택과 룰렛 추첨

상점과 여관은 한 유형으로 묶었습니다. 둘 중 한 곳에 들르면 바로 다음 지점에는 두 곳 모두 나오지 않습니다. 전투와 랜덤 이벤트는 같은 유형이 두 번까지만 이어집니다. 각 지점에서 이동할 수 있는 다음 지점은 인접 리스트에 기록했습니다.

팀원이 만든 맵 스크롤에 제가 자동 이동을 추가했습니다. 노드 사이의 연결선을 그리고 시작 위치에 맞춰 스크롤 범위도 조정했습니다.

룰렛을 돌리기 전에 10칸 중 한 칸을 같은 확률로 뽑습니다. 같은 효과가 3칸이면 그 효과가 나올 확률은 <span class="nowrap">30%입니다</span>. 룰렛이 뽑힌 칸까지 돌아가면 결과를 전달합니다.

[경로 연결 조건](https://github.com/jinu217/Wheel-of-Fortune/blob/b05a9b3eefef31c69257533a6feb62cb88500aae/Assets/Scripts/Map/InGameEventNode.cs#L93-L110) · [노드 연결선](https://github.com/jinu217/Wheel-of-Fortune/blob/b05a9b3eefef31c69257533a6feb62cb88500aae/Assets/Scripts/Map/MapConnectionRenderer.cs#L68-L75) · [맵 스크롤](https://github.com/jinu217/Wheel-of-Fortune/blob/96b96b55ef231acb5d0cd37bad3dc4662a722780/Assets/Scripts/MapMouseScroll.cs#L34-L120) · [룰렛 추첨](https://github.com/jinu217/Wheel-of-Fortune/blob/b05a9b3eefef31c69257533a6feb62cb88500aae/Assets/Scripts/Roulette/RouletteController.cs#L333-L357)

## 보스 스킬을 추가해도 기존 행동이 바뀌지 않도록

게임잼이 끝난 뒤인 8월 21일에 보스 스킬을 추가하다가 행동 번호가 겹치는 걸 발견했습니다. 일반 몬스터 12종 중 11종은 행동 데이터(`ScriptableObject`)에 빈칸을 뜻하는 `4`를 저장했습니다. 새 보스 데이터에서는 같은 숫자가 세 번째 스킬을 뜻했습니다.

기존 에셋을 다시 저장하지 않아도 되도록 일반 몬스터의 `None`은 4로 유지하고, 새 스킬에는 5부터 7까지 배정했습니다. 보스의 행동 번호는 `switch`로 변환합니다. 예를 들어 보스의 `Skill3`은 번호가 4이지만 일반 행동으로 바꾸면 5가 됩니다. 네 번째 칸이 비어 있던 일반 몬스터는 예전처럼 앞의 세 행동만 반복합니다.

[기존 몬스터 데이터](https://github.com/jinu217/Wheel-of-Fortune/blob/a889d301dbe54c3bf7428129a1f6205f098906f3/Assets/Data/Monsters/Monster1.asset#L28-L32) · [행동 데이터 정의](https://github.com/jinu217/Wheel-of-Fortune/blob/b05a9b3eefef31c69257533a6feb62cb88500aae/Assets/Scripts/Data/MonsterData.cs#L13-L30) · [빈 행동 칸 처리](https://github.com/jinu217/Wheel-of-Fortune/blob/b05a9b3eefef31c69257533a6feb62cb88500aae/Assets/Scripts/Data/MonsterData.cs#L74-L103) · [행동 번호](https://github.com/jinu217/Wheel-of-Fortune/blob/b05a9b3eefef31c69257533a6feb62cb88500aae/Assets/Scripts/Battle/MonsterController.cs#L4-L14) · [보스 행동 변환](https://github.com/jinu217/Wheel-of-Fortune/blob/b05a9b3eefef31c69257533a6feb62cb88500aae/Assets/Scripts/Battle/MonsterController.cs#L329-L341)

## 다음 게임잼에서 바꾸고 싶은 점

맡은 기능이 늘면서 직접 플레이해 볼 시간이 부족했습니다. 다음에는 한 판을 끝까지 돌려 볼 시간을 먼저 확보하고, 남은 시간에 어디까지 만들지 정하려고 합니다.
