---
title: "전기톱 키우기"
type: project
order: 4
featured: true
featured_order: 3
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
commit_record: { date: "2026.12.24", branch: "game", mine: 57, total: 234, ai: true }
case_sections:
  - { id: heat, label: "과열 조정" }
  - { id: haptics, label: "휴대폰 진동" }
  - { id: boss-area, label: "보스 구간" }
permalink: /projects/chainsaw-growth/
date: 2025-11-01
last_modified_at: 2026-12-25
year: 2025
period: "2025.10–2026.09"
image: "/images/projects/chainsaw-growth-title.jpg"
thumbnail: "/images/projects/chainsaw-growth-title.jpg"
cover: "/images/projects/chainsaw-growth-title.jpg"
cover_width: 406
cover_height: 850
cover_alt: "전기톱 키우기 타이틀과 시작 버튼"
thumbnail_alt: "전기톱 키우기 타이틀과 시작 버튼"
label: "역할"
role: "7인 팀 · 프로그래머"
technologies: [Unity, "C#", WebGL, 앱인토스]
code: "https://github.com/jinu217/app-in-toss/tree/game"
demo: ""
excerpt: "전기톱으로 나무를 베고 장비를 강화하는 토스 미니게임입니다. 공격과 과열, 보스 구간, 휴대폰 진동을 구현하고 출시 후에는 장비 강화 수치를 조정했습니다."
featured_summary: "버튼을 짧게 끊어 눌러도 열이 쌓이도록 기획자와 함께 발열량과 냉각 속도를 조정했습니다. 출시 후에는 과열 한계가 높은 전기톱일수록 강화 보너스도 커지도록 바꿨습니다."
resume_line: "Unity·C# / 전기톱 조작과 과열, 장비 강화, 앱인토스 진동 연동과 출시 후 업데이트"
---

## 출시와 운영

<img src="{{ '/images/projects/chainsaw-growth.png' | relative_url }}" alt="전기톱 키우기의 시작, 벌목, 과열 상태" width="925" height="604" loading="lazy" decoding="async">

기획자 1명, 프로그래머 4명, 디자이너 2명이 함께 만든 게임을 앱인토스 공모전에 출품한 뒤 토스 미니게임으로 출시했습니다. 저는 전기톱의 이동과 반동, 나무·바위·몬스터를 구현하고 WebGL 빌드와 앱인토스 연동에도 참여했습니다.

2025년 11월 17일에 출시 빌드를 만들었습니다. 팀은 11월 30일에 보스 3종을 추가하고 12월 1일에는 강화 수치와 시작 화면을 수정했습니다. 운영 중 광고 수익이 발생했고 2026년 9월에 서비스를 종료했습니다.

[출시 빌드](https://github.com/jinu217/app-in-toss/commit/092fb8a831b4d0c242e8dbab3c3706f015f1b316) · [보스 3종 추가](https://github.com/jinu217/app-in-toss/commit/bbbcff3)

## 연타로 과열을 피하던 허점
{: #heat }

버튼을 누르고 있으면 전기톱에 열이 쌓이고, 과열되면 3초 동안 공격할 수 없습니다. 그런데 휴대폰에서 타격 직후마다 버튼을 놓았다가 다시 누르니 열이 거의 쌓이지 않아 계속 공격할 수 있었습니다.

손을 떼는 순간부터 전기톱이 식었고, 식는 속도는 열이 쌓이는 속도의 세 배였습니다. AI로 연타가 유리해지는 입력 간격을 계산한 뒤 그 간격으로 직접 눌러 보며 공격이 이어지는지 확인했습니다. 기획자와 상의해 공격 간격은 그대로 두고 발열량과 냉각 규칙을 바꿨습니다.

- **발열:** 출시 빌드에서는 버튼을 누른 시간이 0.2초 이하면 기본 발열량에 10을 곱한 뒤 1을 더합니다.
- **냉각:** 손을 뗀 뒤 0.2초 동안은 열이 식지 않습니다. 그다음부터는 짧게 눌렀을 때 초당 6, 길게 눌렀을 때 초당 11씩 열이 줄어듭니다.

강화 전 전기톱의 기본 발열량은 **초당 3.1**입니다. 완전히 식은 상태에서 버튼을 **0.1초** 누르면 보정 전 발열량은 0.31입니다. 짧은 입력에 해당하므로 여기에 10을 곱하고 1을 더해 열이 4.1만큼 쌓입니다.

**3.1 × 0.1 × 10 + 1 = 4.1**

10월 28일 버전과 출시 빌드 모두 한 번에 쌓이는 열은 4.1이었습니다. 과열 한계가 20에서 10으로 낮아지면서 한 번의 입력으로 채우는 비율은 <span class="nowrap"><strong>20.5%</strong>에서</span> <span class="nowrap"><strong>41%</strong>로</span> 두 배가 됐습니다.

[수정 전 발열과 냉각](https://github.com/jinu217/app-in-toss/blob/e9e548631bf497d7ac0322c829653008f28af6d9/private/unity-project/Assets/Scripts/ChainSaw_Move.cs#L234-L250) · [10월 28일 조정](https://github.com/jinu217/app-in-toss/commit/363a09da1b28d8dfa3b1567ec63d3dd03fc7825a) · [출시 빌드의 씬 설정](https://github.com/jinu217/app-in-toss/blob/092fb8a831b4d0c242e8dbab3c3706f015f1b316/private/unity-project/Assets/Scenes/Game.unity#L4355-L4365) · [발열 보정과 냉각 코드](https://github.com/jinu217/app-in-toss/blob/092fb8a831b4d0c242e8dbab3c3706f015f1b316/private/unity-project/Assets/Scripts/ChainSaw_Move.cs#L282-L315)

<div class="case-back"><a href="#case-index">사례 목차로 ↑</a></div>

## 연속으로 나무를 벨 때 빠지던 진동
{: #haptics }

토스 앱에서 나무를 연달아 베면 가끔 진동이 빠졌습니다. 첫 요청을 처리한 뒤 300ms 안에 들어온 요청을 모두 버리고 있었습니다. 대기 중인 진동 횟수를 최대 20회까지 기록하고 **최소 120ms 간격**으로 하나씩 재생하자 누락이 줄었습니다. 앱이 화면에 보이지 않을 때는 다음 진동을 보류합니다.

Unity에서 C#의 `Haptics.Generate`를 WebGL 템플릿의 JavaScript 함수에 연결했습니다. 이 함수는 앱인토스 진동 API를 호출하고, 해당 기능이 없으면 브라우저 진동을 사용합니다.

[기존 진동 처리](https://github.com/jinu217/app-in-toss/blob/97661ff3cc1d806b5b0eaf9d725caa988fd72620/private/unity-project/Assets/WebGLTemplates/TossHaptics/index.html#L15-L19) · [대기 횟수와 재생 간격](https://github.com/jinu217/app-in-toss/blob/f2ea160e2f1661fcfa85ab90e912eb7e6f665aac/private/unity-project/Assets/WebGLTemplates/TossHaptics/index.html#L16-L76)

<h2 id="게임-오버-때-겹치는-패널과-일시-정지-중-남는-나무"><span id="게임이-멈춰도-계속돼야-하는-처리">게임 오버 때 겹치는 패널과 일시 정지 중 남는 나무</span></h2>

- 게임 오버 화면에 일시 정지 패널이 겹쳐 보였습니다. 게임 오버 이벤트가 발생하면 패널을 닫고 일시 정지 버튼을 비활성화하도록 했습니다. [패널 정리](https://github.com/jinu217/app-in-toss/blob/a3d87c265a15a5eb05589dff38aa6c2805942372/private/unity-project/Assets/Scripts/Manager/GameOverManager.cs#L69-L73)
- 게임을 일시 정지하면 타이머도 멈춰 쓰러진 나무가 화면에 남았습니다. `WaitForSecondsRealtime`으로 지정한 시간만큼 기다린 뒤 `SetActive(false)`로 나무를 비활성화했습니다. 나무를 재사용할 때 상태를 초기화하는 방식은 팀원과 함께 설계했습니다. [나무 비활성화](https://github.com/jinu217/app-in-toss/blob/67624fc3736cfab5af6034096795ef00b6809bc6/private/unity-project/Assets/Scripts/In-game/Tree.cs#L141-L147)

## 전기톱 강화와 보스 전용 구간
{: #boss-area }

가장 가까운 나무가 바뀌면 화면에 표시할 대상도 바꿉니다. 나무 하나를 베면 다음 나무가 앞으로 오자마자 첫 타격이 들어갑니다. 손을 떼거나 목표가 사라지면 공격 타이머를 초기화합니다.

장비를 강화하면 공격력과 공격 간격, 과열 한계와 반동이 달라집니다. 출시 당시에는 과열 한계에 고정값을 더했습니다. 출시 후에는 전기톱의 기본 과열 한계에 비례해 보너스가 늘어나도록 바꿨습니다.

기존 나무를 뒤로 밀어 보스를 등장시키면 나무의 이동과 재사용 순서가 꼬일 수 있었습니다. AI로 여러 구현 방법을 비교한 뒤 나무 생성기 코드를 직접 분석했습니다. 기획자와 상의해 나무와 바위가 생성되지 않는 전용 구간을 두고 그 자리에 보스를 배치했습니다.

[첫 타격과 공격 처리](https://github.com/jinu217/app-in-toss/blob/092fb8a831b4d0c242e8dbab3c3706f015f1b316/private/unity-project/Assets/Scripts/ChainSaw_Move.cs#L341-L404) · [강화 보너스 수정](https://github.com/jinu217/app-in-toss/commit/d4a2bfac4ecc589f410aa29663ce420960c2b8ab) · [보스 구간 배치](https://github.com/jinu217/app-in-toss/commit/4431974)
