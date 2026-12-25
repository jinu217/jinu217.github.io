---
title: "MapleLikeClient"
type: project
order: 5
layout: case-study
lang: ko
slug: maplelikeclient
case_sections:
  - { id: platform, label: "발판 충돌" }
  - { id: jump-input, label: "점프 입력" }
  - { id: attack-id, label: "공격 판정" }
permalink: /projects/maplelikeclient/
date: 2026-08-01
last_modified_at: 2026-12-25
year: 2026
period: "2026.07–08"
image: "/images/projects/maplelikeclient.png"
thumbnail: "/images/projects/maplelikeclient.png"
cover: "/images/projects/maplelikeclient.png"
cover_width: 720
cover_height: 400
cover_alt: "파란 플레이어가 지면에 서 있고 빨간 적이 얇은 발판 위에 있는 2D 액션 화면"
thumbnail_alt: "MapleLikeClient의 지면과 공중 발판"
label: "담당 구현"
role: "개인 프로젝트"
technologies: [C++, SFML, JSON]
code: "https://github.com/jinu217/MapleLikeClient"
demo: ""
excerpt: "C++와 SFML로 2D 액션 게임을 만들며 게임 루프를 익혔습니다. 착지 직전이나 발판을 벗어난 직후에 누른 점프 키도 인식하도록 했습니다."
resume_line: "C++·SFML / 게임 루프, 발판 충돌과 점프 입력, 공격 판정, JSON 레벨 로딩"
pdf_start: 24
pdf_end: 25
appendix_start: 44
appendix_end: 46
---

## 엔진 없이 게임 루프를 만든 이유

Unity에서 점프 키를 누른 뒤 캐릭터가 발판을 딛고 뛰어오르기까지, 엔진이 어떤 일을 하는지 궁금했습니다. C++로 입력을 읽고 물리와 충돌을 계산한 뒤 화면을 그리는 과정을 따라가 봤습니다. AI에게 구동 방식을 설명받고, 코드는 직접 따라 입력했습니다.

매 프레임 `Game`이 입력을 받고 월드 상태를 갱신한 다음 화면을 그립니다. 이때 한 번에 시뮬레이션하는 시간은 최대 1/60초로 제한했습니다. `World`는 발판과 적, 아이템을 관리하고 `Player`는 이동과 충돌, 전투를 처리합니다.

[Game.cpp에서 게임 루프 보기](https://github.com/jinu217/MapleLikeClient/blob/8d23f2d7833fab796f05cebd5a2d8ca4b8c8f66d/MapleLikeClient/Game.cpp)

## 아래에서 통과하고 위에서는 착지하는 발판
{: #platform }

처음에는 얇은 발판도 사방이 막혀 있었습니다. 밑에서 뛰면 머리가 부딪혔고 옆에서 다가가면 벽처럼 막혔습니다. 캐릭터와 발판이 겹친 순간의 위치만 봐서는 아래에서 올라오는 중인지, 위에서 내려오는 중인지 알기 어려웠습니다.

발판을 `Solid`와 `OneWay`로 나누고 레벨 JSON에서 얇은 발판 7개를 단방향으로 바꿨습니다. 단방향 발판은 옆으로 지나갈 수 있게 수평 충돌에서 제외했습니다.

캐릭터가 상승 중이 아니면 **직전 프레임의 발 위치**가 발판 윗면과 같거나 그보다 높았는지 확인합니다. 이때 발이 윗면보다 1픽셀 아래에 있어도 허용합니다. 수직 속도가 0이어도 이 검사를 통과할 수 있지만 **실제 착지 처리는 내려올 때만** 합니다.

이제 아래에서 점프해 위에 올라설 수 있습니다. 아래 방향과 점프를 함께 누르면 잠시 착지 판정을 건너뛰어 내려갑니다. 피격, 등반, 리스폰 때는 단방향 발판에 서 있던 상태도 초기화합니다.

[첫 버전의 충돌 처리](https://github.com/jinu217/MapleLikeClient/blob/bdebe407e05cee2d2e91c2f9956d23ebed79bcb8/MapleLikeClient/Player.cpp#L338-L349) · [단방향 발판의 착지 조건](https://github.com/jinu217/MapleLikeClient/blob/8d23f2d7833fab796f05cebd5a2d8ca4b8c8f66d/MapleLikeClient/Player.cpp#L491-L506)

## 점프 키를 조금 일찍 누르거나 늦게 누르면
{: #jump-input }

지상에서 한 번, 공중에서 한 번 뛸 수 있습니다. 점프 키를 조금 일찍 누르거나 늦게 눌러도 의도한 대로 뛸 수 있도록 입력 시점과 남은 점프 횟수를 함께 확인합니다.

- **착지 직전**에도 공중 점프가 남아 있으면 키를 누르는 즉시 뜁니다. 두 번 모두 썼다면 입력을 점프 버퍼에 최대 <span class="nowrap">0.12초</span> 동안 저장합니다. 그 안에 착지하면 바로 다시 뜁니다.
- **발판을 벗어난 직후**에는 <span class="nowrap">0.1초</span> 동안 지상 점프를 허용합니다. 이 시간(코요테 타임)이 지나면 지상 점프를 한 번 쓴 것으로 계산합니다.

점프하는 순간 두 타이머를 초기화하고 점프 횟수를 올립니다. 사다리나 로프를 탈 때는 횟수도 함께 초기화합니다. 가변 점프를 적용해 점프 키를 일찍 떼면 상승 속도가 줄어 캐릭터가 더 낮게 뜁니다.

[공중 점프와 코요테 타임](https://github.com/jinu217/MapleLikeClient/blob/8d23f2d7833fab796f05cebd5a2d8ca4b8c8f66d/MapleLikeClient/Player.cpp#L378-L411) · [착지 직후 점프](https://github.com/jinu217/MapleLikeClient/blob/8d23f2d7833fab796f05cebd5a2d8ca4b8c8f66d/MapleLikeClient/Player.cpp#L70-L76) · [점프 횟수와 시간 설정](https://github.com/jinu217/MapleLikeClient/blob/8d23f2d7833fab796f05cebd5a2d8ca4b8c8f66d/MapleLikeClient/Player.h#L91-L106) · [등반 상태 전환](https://github.com/jinu217/MapleLikeClient/blob/8d23f2d7833fab796f05cebd5a2d8ca4b8c8f66d/MapleLikeClient/Player.cpp#L278-L351)

<div class="case-back"><a href="#case-index">사례 목차로 ↑</a></div>

## 플레이어를 부드럽게 따라가는 카메라

카메라 중심이 월드 밖으로 나가지 않도록 이동 범위를 제한했습니다. 매 프레임 카메라가 플레이어 쪽으로 얼마나 이동할지는 다음 보간 계수로 정합니다.

**1 − exp(−속도 × 경과 시간)**

[카메라 추적과 경계](https://github.com/jinu217/MapleLikeClient/blob/8d23f2d7833fab796f05cebd5a2d8ca4b8c8f66d/MapleLikeClient/CameraController.cpp)

## 여러 프레임에 걸친 중복 피해 방지
{: #attack-id }

공격 판정이 여러 프레임 동안 적과 겹쳐도 피해는 한 번만 줘야 합니다. 새 공격을 시작할 때마다 ID를 올리고, 적은 마지막으로 맞은 공격의 ID를 기억해 같은 공격을 무시합니다. 여러 공격자가 동시에 싸우도록 확장하려면 공격자별로 피격 기록을 따로 관리해야 합니다.

[Enemy.cpp의 공격 ID 검사](https://github.com/jinu217/MapleLikeClient/blob/8d23f2d7833fab796f05cebd5a2d8ca4b8c8f66d/MapleLikeClient/Enemy.cpp#L46-L52)

## 레벨 데이터와 아이템 처리

`LevelLoader`는 JSON에서 좌표와 크기, 발판과 등반 객체의 종류를 확인한 뒤 `LevelData`를 만듭니다. `World`는 환경 객체를 `vector`에 보관합니다. `Player`가 발판을 복사하지 않고 읽을 수 있도록 `span<const Platform>`을 넘깁니다. 원본 벡터가 재할당되면 이전에 넘긴 범위는 더 이상 유효하지 않습니다.

같은 종류의 아이템을 20개 보유한 경우에는 새 아이템을 만료 전까지 바닥에 남겨 둡니다. 회복약은 체력이 실제로 늘어났을 때만 차감합니다.

[레벨 검증](https://github.com/jinu217/MapleLikeClient/blob/8d23f2d7833fab796f05cebd5a2d8ca4b8c8f66d/MapleLikeClient/LevelLoader.cpp) · [아이템 획득](https://github.com/jinu217/MapleLikeClient/blob/8d23f2d7833fab796f05cebd5a2d8ca4b8c8f66d/MapleLikeClient/World.cpp#L98-L104) · [보유 한도](https://github.com/jinu217/MapleLikeClient/blob/8d23f2d7833fab796f05cebd5a2d8ca4b8c8f66d/MapleLikeClient/Inventory.h#L15) · [회복 처리](https://github.com/jinu217/MapleLikeClient/blob/8d23f2d7833fab796f05cebd5a2d8ca4b8c8f66d/MapleLikeClient/Game.cpp#L61-L62)
