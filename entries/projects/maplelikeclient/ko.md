---
title: "MapleLikeClient"
type: project
order: 5
layout: case-study
lang: ko
slug: maplelikeclient
permalink: /projects/maplelikeclient/
date: 2026-08-01
year: 2026
period: "2026.07–08"
image: "/images/projects/maplelikeclient.png"
thumbnail: "/images/projects/maplelikeclient.png"
cover: "/images/projects/maplelikeclient.png"
cover_alt: "파란 플레이어가 지면에 서 있고 빨간 적이 얇은 발판 위에 있는 2D 액션 화면"
thumbnail_alt: "MapleLikeClient의 지면과 공중 발판"
label: "담당 구현"
role: "개인 프로젝트"
technologies: [C++, SFML, JSON]
code: "https://github.com/jinu217/MapleLikeClient"
demo: ""
excerpt: "C++와 SFML로 2D 액션 게임을 만들었습니다. 게임 루프부터 단방향 발판, 점프 입력 보정, 공격 판정과 레벨 로딩까지 직접 다뤘습니다."
resume_line: "C++·SFML / 이동·충돌·입력 보정·전투·카메라·JSON 레벨 로딩"
pdf_start: 24
pdf_end: 25
appendix_start: 44
appendix_end: 46
---

## 엔진 없이 게임 루프를 만든 이유

Unity가 대신 처리하던 입력, 물리와 충돌, 상태 전환, 데이터 로딩과 렌더링이 어떤 순서로 이어지는지 이해하고 싶었습니다. AI에게 구동 방식을 설명받고, 코드는 직접 따라 입력했습니다.

`Game`이 입력을 받고 월드 상태를 갱신한 다음 화면을 그립니다. 한 프레임의 시뮬레이션에 적용하는 경과 시간은 최대 1/60초로 제한했습니다. `World`는 발판과 적, 아이템을 소유하고 `Player`는 이동과 충돌, 전투를 처리합니다.

[Game.cpp에서 게임 루프 보기](https://github.com/jinu217/MapleLikeClient/blob/8d23f2d7833fab796f05cebd5a2d8ca4b8c8f66d/MapleLikeClient/Game.cpp)

## 아래에서 통과하고 위에서는 착지하는 발판

첫 버전에서는 모든 발판이 막힌 지형이었습니다. 얇은 발판 밑에서 점프하면 머리가 부딪혔고 옆에서 다가가면 벽처럼 막혔습니다. 겹친 순간의 위치만으로는 발판 아래에서 올라오는 중인지, 위에서 내려오는 중인지 구분하기 어려웠습니다.

발판을 `Solid`와 `OneWay`로 나누고 레벨 JSON에서 얇은 발판 7개를 단방향으로 바꿨습니다. 단방향 발판은 수평 충돌에서 제외했습니다. 수직 속도가 아래쪽을 향하거나 0이고 이전 프레임의 발이 발판 윗면보다 높거나 허용 오차 1픽셀 이내일 때만 착지합니다.

이제 아래에서 점프해 위에 올라설 수 있습니다. 아래 방향과 점프를 함께 누르면 잠시 착지 판정을 건너뛰어 내려갑니다. 피격, 등반, 리스폰 때는 단방향 발판에 서 있던 상태도 초기화합니다.

[첫 버전의 충돌 처리](https://github.com/jinu217/MapleLikeClient/blob/bdebe407e05cee2d2e91c2f9956d23ebed79bcb8/MapleLikeClient/Player.cpp#L338-L349) · [단방향 발판의 착지 조건](https://github.com/jinu217/MapleLikeClient/blob/8d23f2d7833fab796f05cebd5a2d8ca4b8c8f66d/MapleLikeClient/Player.cpp#L491-L499)

## 점프 입력과 카메라

- **점프 버퍼**로 착지 직전에 누른 점프를 잠시 기억해 착지하는 순간 실행합니다.
- **코요테 타임**을 두어 발판을 막 벗어나도 점프할 수 있습니다. 시간이 지나면 점프를 한 번 사용한 것으로 계산합니다.
- **가변 점프**는 점프 키를 일찍 놓으면 상승 속도를 줄여 높이를 조절합니다.

점프하면 두 타이머를 모두 초기화하고 사용 횟수를 올립니다. 사다리나 로프를 타면 점프 횟수와 타이머를 초기화합니다. 카메라 중심은 월드 안으로 제한하고 `1 - exp(-속도 × 경과 시간)`을 보간에 사용해 플레이어를 부드럽게 따라가도록 했습니다.

[점프 처리](https://github.com/jinu217/MapleLikeClient/blob/8d23f2d7833fab796f05cebd5a2d8ca4b8c8f66d/MapleLikeClient/Player.cpp) · [등반 상태 전환](https://github.com/jinu217/MapleLikeClient/blob/8d23f2d7833fab796f05cebd5a2d8ca4b8c8f66d/MapleLikeClient/Player.cpp#L278-L313) · [카메라 추적과 경계](https://github.com/jinu217/MapleLikeClient/blob/8d23f2d7833fab796f05cebd5a2d8ca4b8c8f66d/MapleLikeClient/CameraController.cpp)

## 여러 프레임에 걸친 중복 피해 방지

공격이 시작될 때마다 ID를 올리고 적은 마지막으로 처리한 공격 ID를 기록합니다. 공격 판정이 여러 프레임 동안 적과 겹쳐도 같은 공격으로는 피해를 한 번만 줍니다. 여러 공격자가 동시에 싸우는 구조로 확장할 때는 공격자를 구분하고 피격 기록도 따로 관리해야 합니다.

[Enemy.cpp의 공격 ID 검사](https://github.com/jinu217/MapleLikeClient/blob/8d23f2d7833fab796f05cebd5a2d8ca4b8c8f66d/MapleLikeClient/Enemy.cpp#L46-L52)

## 레벨 데이터와 아이템 처리

`LevelLoader`가 JSON의 좌표와 크기, 발판과 등반 객체의 종류를 검증한 뒤 `LevelData`를 만듭니다. `World`가 환경 객체를 `vector`로 소유하며, `Player`에는 `span<const Platform>`으로 발판을 복사하지 않고 읽을 범위만 전달합니다. 원본 벡터가 재할당되면 기존 조회 범위는 무효가 됩니다.

같은 종류의 아이템을 20개 보유한 경우에는 새 아이템을 만료 전까지 바닥에 남겨 둡니다. 회복약은 체력이 실제로 늘어났을 때만 차감합니다.

[레벨 검증](https://github.com/jinu217/MapleLikeClient/blob/8d23f2d7833fab796f05cebd5a2d8ca4b8c8f66d/MapleLikeClient/LevelLoader.cpp) · [아이템 획득](https://github.com/jinu217/MapleLikeClient/blob/8d23f2d7833fab796f05cebd5a2d8ca4b8c8f66d/MapleLikeClient/World.cpp#L98-L104) · [보유 한도](https://github.com/jinu217/MapleLikeClient/blob/8d23f2d7833fab796f05cebd5a2d8ca4b8c8f66d/MapleLikeClient/Inventory.h#L15) · [회복 처리](https://github.com/jinu217/MapleLikeClient/blob/8d23f2d7833fab796f05cebd5a2d8ca4b8c8f66d/MapleLikeClient/Game.cpp#L61-L62)
