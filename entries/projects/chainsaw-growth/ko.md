---
title: "전기톱 키우기"
type: project
order: 3
featured: true
featured_type: "토스 미니게임 · 출시 및 운영"
case_id: heat
case_label: "연타와 과열 보정"
pdf_start: 15
pdf_end: 18
appendix_start: 39
appendix_end: 40
layout: case-study
lang: ko
slug: chainsaw-growth
permalink: /projects/chainsaw-growth/
date: 2025-11-01
year: 2025
period: "2025.10–2026.09"
image: "/images/projects/chainsaw-growth-title.jpg"
thumbnail: "/images/projects/chainsaw-growth-title.jpg"
cover: "/images/projects/chainsaw-growth-title.jpg"
cover_alt: "전기톱 키우기 타이틀과 시작 버튼"
thumbnail_alt: "전기톱 키우기 타이틀과 시작 버튼"
label: "역할"
role: "7인 팀 · 프로그래머"
technologies: [Unity, "C#", WebGL, 앱인토스]
code: "https://github.com/jinu217/app-in-toss/tree/game"
demo: ""
excerpt: "전기톱으로 나무를 베고 장비를 강화하는 토스 미니게임입니다. 공격과 과열, 성장 수치, 보스 구간과 휴대폰 진동을 맡아 출시 후에도 업데이트했습니다."
featured_summary: "연타하면 과열을 피하면서 계속 공격할 수 있었습니다. 기획자와 함께 짧은 입력의 발열량과 냉각 속도를 조정했습니다."
resume_line: "토스 미니게임 출시·운영 / 전기톱 공격과 과열, 성장 수치, 앱인토스 진동 연동"
---

## 출시와 운영

![전기톱 키우기의 시작, 벌목, 과열 상태]({{ '/images/projects/chainsaw-growth.png' | relative_url }})

기획자 1명, 프로그래머 4명, 디자이너 2명이 앱인토스 공모전에 출품한 게임입니다. 저는 전기톱의 이동·공격·과열·반동, 강화 수치, 나무·바위·몬스터, 보스 구간과 진동 연동을 맡았습니다. WebGL 빌드와 앱인토스 적용에도 참여했습니다.

2025년 11월 17일 출시 빌드를 만들고, 11월 30일 보스 3종을 추가했습니다. 12월 1일에는 강화 수치와 시작 화면을 수정했습니다. 운영 기간에 광고 수익이 발생했고 2026년 9월에 운영을 종료했습니다.

[출시 빌드](https://github.com/jinu217/app-in-toss/commit/092fb8a831b4d0c242e8dbab3c3706f015f1b316) · [보스 3종 추가](https://github.com/jinu217/app-in-toss/commit/bbbcff3)

## 연타로 과열을 피하던 허점
{: #heat }

버튼을 누르고 있으면 열이 쌓이고, 한계에 이르면 3초 동안 공격이 멈춥니다. 그런데 휴대폰에서 타격 직후 손을 떼고 다시 누르자 열은 거의 쌓이지 않고 피해는 계속 들어갔습니다.

손을 떼는 즉시 열이 쌓이는 속도의 세 배로 식고 있었습니다. AI로 연타가 유리해지는 입력 구간을 계산한 뒤 직접 플레이해 확인했습니다. 기획자와 공격 간격은 유지하면서 발열량과 냉각 규칙을 조정했습니다.

- **발열** — 출시 빌드에서는 0.2초 이하로 누른 입력의 기본 발열량을 10배로 보정한 뒤 1을 더합니다.
- **냉각** — 손을 뗀 뒤 0.2초 동안은 열이 식지 않습니다. 이후 짧은 입력은 초당 6, 긴 입력은 초당 11씩 열이 줄어듭니다.

열이 없는 상태에서 강화 전 전기톱을 **0.1초** 누르면, 냉각이 시작되기 전까지 쌓이는 열은 `3.1 × 0.1 × 10 + 1 = 4.1`입니다. 10월 28일 버전과 출시 빌드에서 발열량은 같았지만, 과열 한계가 20에서 10으로 줄면서 한 번에 채우는 비율은 **20.5%에서 41%**로 올랐습니다.

[수정 전 발열과 냉각](https://github.com/jinu217/app-in-toss/blob/e9e548631bf497d7ac0322c829653008f28af6d9/private/unity-project/Assets/Scripts/ChainSaw_Move.cs#L234-L250) · [10월 28일 조정](https://github.com/jinu217/app-in-toss/commit/363a09da1b28d8dfa3b1567ec63d3dd03fc7825a) · [출시 빌드의 씬 설정](https://github.com/jinu217/app-in-toss/blob/092fb8a831b4d0c242e8dbab3c3706f015f1b316/private/unity-project/Assets/Scenes/Game.unity#L4355-L4365) · [발열 보정과 냉각 코드](https://github.com/jinu217/app-in-toss/blob/092fb8a831b4d0c242e8dbab3c3706f015f1b316/private/unity-project/Assets/Scripts/ChainSaw_Move.cs#L282-L315)

## 연속으로 나무를 벨 때 빠지던 진동

Unity WebGL에서 C#의 `Haptics.Generate`가 WebGL 템플릿의 JavaScript 함수를 호출하도록 연결했습니다. 이 함수는 앱인토스 진동 API를 호출하고, 해당 기능이 없으면 브라우저 진동을 사용합니다.

토스 앱에서 나무를 연달아 베자 진동이 빠졌습니다. 첫 요청을 처리한 뒤 300ms 안에 들어온 요청을 버리는 코드가 원인이었습니다. 대기 횟수를 최대 20회까지 쌓고 **최소 120ms 간격**으로 한 번씩 재생하자 진동 누락이 줄었습니다. 앱이 가려지면 다음 진동을 보류합니다.

[기존 진동 처리](https://github.com/jinu217/app-in-toss/blob/97661ff3cc1d806b5b0eaf9d725caa988fd72620/private/unity-project/Assets/WebGLTemplates/TossHaptics/index.html#L15-L19) · [대기 횟수와 재생 간격](https://github.com/jinu217/app-in-toss/blob/f2ea160e2f1661fcfa85ab90e912eb7e6f665aac/private/unity-project/Assets/WebGLTemplates/TossHaptics/index.html#L16-L76)

## 게임이 멈춰도 끝나야 하는 처리

- 게임오버 화면과 일시정지 패널이 겹쳤습니다. 게임오버 이벤트가 오면 패널을 닫고 일시정지 버튼을 비활성화했습니다. [패널 정리](https://github.com/jinu217/app-in-toss/blob/a3d87c265a15a5eb05589dff38aa6c2805942372/private/unity-project/Assets/Scripts/Manager/GameOverManager.cs#L69-L73)
- 쓰러진 나무의 회수 시간이 게임 시간에 묶여 있었습니다. `WaitForSecondsRealtime`으로 실제 경과 시간을 재서 게임이 멈춰도 나무를 풀로 돌려보냈습니다. 재사용할 때의 초기화는 팀원과 함께 설계했습니다. [나무 회수](https://github.com/jinu217/app-in-toss/blob/67624fc3736cfab5af6034096795ef00b6809bc6/private/unity-project/Assets/Scripts/In-game/Tree.cs#L141-L147)

## 전기톱 강화와 보스 전용 구간

가장 가까운 나무가 바뀌면 화면에 표시할 대상과 첫 타격을 갱신합니다. 손을 떼거나 목표가 사라지면 공격 타이머를 초기화합니다. 강화 결과는 공격력·공격 간격·과열 한계·반동에 반영했습니다. 출시 후에는 과열 한계에 더하던 고정 보너스를 기본 한계에 비례하도록 바꿨습니다.

기존 나무를 뒤로 밀어 보스를 등장시키면 나무의 이동과 재사용 순서가 꼬일 수 있었습니다. AI로 구현 방법을 비교하고 직접 생성기 코드를 분석한 뒤 기획자와 보스 전용 구간을 정했습니다. 이 구간에서는 일반 나무와 바위를 생성하지 않고 앞뒤 나무 사이에 보스를 배치했습니다.

[첫 타격과 공격 처리](https://github.com/jinu217/app-in-toss/blob/092fb8a831b4d0c242e8dbab3c3706f015f1b316/private/unity-project/Assets/Scripts/ChainSaw_Move.cs#L341-L404) · [강화 보너스 수정](https://github.com/jinu217/app-in-toss/commit/d4a2bfac4ecc589f410aa29663ce420960c2b8ab) · [보스 구간 배치](https://github.com/jinu217/app-in-toss/commit/4431974)

## 작업 기록

2026년 12월 24일 기준 `game` 브랜치에서 병합 커밋을 제외한 234개 중 제 계정으로 작성한 커밋은 57개(24.4%)입니다. AI로 구현한 코드도 포함됩니다. 직접 플레이해 문제를 재현하고 기획자와 수정 방향을 정했습니다.
