---
title: "Knight Only"
type: project
order: 3
featured: true
featured_order: 1
featured_type: "2D 액션 로그라이크"
case_id: combat-hit
case_label: "일반 공격의 피해 판정"
pdf_start: 5
pdf_end: 10
appendix_start: 34
appendix_end: 36
layout: case-study
lang: ko
slug: knight-only
commit_record: { date: "2026.12.24", branch: "develop", mine: 128, total: 503, ai: true }
case_sections:
  - { id: combat-hit, label: "공격 판정" }
  - { id: dash, label: "대시와 넉백" }
  - { id: boss-field, label: "보스 행동" }
  - { id: save-recovery, label: "저장과 복구" }
permalink: /projects/knight-only/
date: 2025-12-01
last_modified_at: 2026-12-25
year: 2025
period: "2025.12–2026.11"
image: "/images/projects/knight-only-title.jpg"
thumbnail: "/images/projects/knight-only-title.jpg"
cover: "/images/projects/knight-only-title.jpg"
cover_width: 1920
cover_height: 1080
cover_alt: "Knight Only 타이틀 화면"
thumbnail_alt: "Knight Only 타이틀 화면"
label: "역할"
role: "4인 팀 · 프로그래머"
technologies: [Unity, "C#", Windows, macOS]
code: "https://github.com/jinu217/KO/tree/develop"
demo: ""
excerpt: "졸업작품으로 만든 2D 액션 로그라이크입니다. 플레이어 전투와 일반 적 AI, 보스 10종의 초기 동작을 구현하고 씬 전환과 저장·복구를 맡았습니다."
featured_summary: "플레이어 이동과 전투, 장비 교체를 맡았습니다. 한 번 휘두른 무기가 같은 적의 여러 부위에 닿아도 피해는 한 번만 들어가도록 했습니다."
resume_line: "Unity·C# / 플레이어 전투와 장비, 일반 적 AI와 보스 10종의 초기 동작, 씬 전환과 저장·복구"
---

프로그래머 3명과 디자이너 1명이 2025년 12월에 기획을 시작했습니다. 2026년 4월부터 개발해 11월에 프로젝트를 마무리했습니다. 저는 플레이어가 적과 싸우고 장비를 바꾼 뒤 다음 스테이지로 넘어가는 과정을 맡았습니다.

## 한 번 공격했는데 같은 적이 여러 번 맞은 이유
{: #combat-hit }

<img src="{{ '/images/projects/knight-only.jpg' | relative_url }}" alt="숲 스테이지에서 기사가 적을 공격하는 장면" width="1920" height="1080" loading="lazy" decoding="async">

처음에는 공격 범위 안에 있는 충돌체마다 피해를 줬습니다. 그래서 무기를 한 번 휘둘러 같은 적의 충돌체 두 개를 맞히면 피해가 두 번 들어갔습니다.

지금은 일반 공격을 시작할 때마다 `HashSet`을 새로 만들어 **이미 맞은 적의 ID**를 기록합니다. 충돌체의 상위 객체에서 `IDamageable`을 찾아 그 대상의 ID를 추가합니다. 이미 기록한 ID라면 `HashSet.Add`가 `false`를 반환하므로 피해를 다시 주지 않습니다. 다음 공격에서는 같은 적을 다시 맞힐 수 있습니다.

[공격 대상 중복 제거 코드](https://github.com/jinu217/KO/blob/dcb3c48c4328ce76ca9881230722f3de9f0224cd/Assets/Scripts/Player/PlayerController.cs#L1576-L1609)

## 방향키 입력이 대시와 넉백에 간섭하지 않도록 한 방법
{: #dash }

Input System 콜백에서 점프와 공격을 제한해도 이미 누르고 있던 방향키의 입력값은 남아 있습니다. 일반 이동 계산을 계속하면 넉백의 수평 속도와 대시 중 0으로 설정한 중력 배율을 덮어쓸 수 있습니다.

그래서 대시나 넉백 중에는 `FixedUpdate`에서 일반 이동 계산을 건너뛰도록 했습니다. 대시 방향은 시작할 때 정하고, 대시가 끝나면 저장해 둔 중력 배율을 복원합니다.

<span class="nowrap">[입력 조건](https://github.com/jinu217/KO/blob/dcb3c48c4328ce76ca9881230722f3de9f0224cd/Assets/Scripts/Player/PlayerController.cs#L936-L963) · [공격 입력](https://github.com/jinu217/KO/blob/dcb3c48c4328ce76ca9881230722f3de9f0224cd/Assets/Scripts/Player/PlayerController.cs#L1258-L1267)</span>&emsp; <span class="nowrap">[물리 갱신](https://github.com/jinu217/KO/blob/dcb3c48c4328ce76ca9881230722f3de9f0224cd/Assets/Scripts/Player/PlayerController.cs#L2427-L2498) · [대시와 중력 복원](https://github.com/jinu217/KO/blob/dcb3c48c4328ce76ca9881230722f3de9f0224cd/Assets/Scripts/Player/PlayerController.cs#L1126-L1166)</span>

### 행동에 따라 입력과 충돌을 제한한 경우

[16단계로 나눈 튜토리얼](https://github.com/jinu217/KO/blob/dcb3c48c4328ce76ca9881230722f3de9f0224cd/Assets/Scripts/Tutorial/TutorialManager.cs#L80-L110)에서는 진행 단계에 맞춰 대시, 공격, 인벤토리 사용을 허용합니다. 아래로 점프할 때는 딛고 있던 발판과의 충돌만 껐다가 캐릭터가 발판 아래로 내려가면 다시 켭니다.

<div class="case-back"><a href="#case-index">사례 목차로 ↑</a></div>

## 보스가 안전 필드 밖으로 나갔을 때
{: #boss-field }

<img src="{{ '/images/projects/knight-only-boss2.jpg' | relative_url }}" alt="2스테이지 메인 보스가 안전 필드를 펼친 장면" width="1920" height="1080" loading="lazy" decoding="async">

제가 구현한 2스테이지 보스의 안전 필드는 18초 동안 유지됩니다. 이때 보스가 받는 피해는 **필드 밖에서 12%, 안에서 40%** 줄어듭니다. 필드 안에서는 4.5초마다 최대 체력의 <span class="nowrap">1%씩</span> 회복합니다.

보스가 필드 밖에 머문 지 4.5초가 지나면 복귀 공격을 시도합니다. 8초가 되면 공격이나 스턴보다 강제 복귀를 우선합니다.

보스가 공격하는 중에도 컴포넌트의 `Update`에서 체력 회복과 필드 만료를 처리합니다. 보스 AI가 먼저 실행되는 프레임에는 AI의 `Tick`에서도 만료 여부를 확인해 방어 효과가 남지 않게 했습니다.

[안전 필드 구현](https://github.com/jinu217/KO/blob/11b936ca037e28c429e15d53e195c67a01cc8188/Assets/Scripts/Enemys/Boss/Stage2/Stage2_MainBossDesireSkill.cs#L83-L126) · [필드 만료와 복귀 조건](https://github.com/jinu217/KO/blob/dcb3c48c4328ce76ca9881230722f3de9f0224cd/Assets/Scripts/Enemys/Boss/Stage2/Stage2_MainBossDesireSkill.cs#L91-L135) · [씬에 저장한 설정값](https://github.com/jinu217/KO/blob/dcb3c48c4328ce76ca9881230722f3de9f0224cd/Assets/Scenes/Stage2/Stage2-6.unity#L16642-L16661)

저는 **보스 10종의 초기 동작**을 구현했습니다. 이후 팀원이 중간 보스와 2~5스테이지 메인 보스의 패턴과 연출을 크게 확장했고, 스킬 실행기는 함께 만들었습니다.

일반 적이 플레이어를 발견하고 추격하는 행동도 맡았습니다. 중간 보스가 무기를 들어 올릴 때 몸통과 무기 끝 사이에 공격 판정이 비던 구간도 메웠습니다.

[4스테이지 초기 구현](https://github.com/jinu217/KO/commit/2dd94a9f4db54606e2ff32324687a6f0e01d9e4d) · [5스테이지 초기 구현](https://github.com/jinu217/KO/commit/11b936ca037e28c429e15d53e195c67a01cc8188) · [팀원의 후속 작업](https://github.com/jinu217/KO/commit/cdfb1e213124bc064c0c6080916b5bbe2412354b) · [일반 적](https://github.com/jinu217/KO/blob/dcb3c48c4328ce76ca9881230722f3de9f0224cd/Assets/Scripts/Enemys/Enemy/EnemyController.cs) · [근접 공격 범위](https://github.com/jinu217/KO/blob/dcb3c48c4328ce76ca9881230722f3de9f0224cd/Assets/Scripts/Enemys/Boss/Common/MidBossController.cs#L56-L91)

## BPM과 장비에 따른 능력치 계산

팀원이 만든 BPM(심장 박동 수)·SP·명상 시스템에 구간별 배율과 탈진을 추가하고, 공격이 적중하면 SP를 얻도록 했습니다. 공격과 대시는 BPM을 높이고 명상은 BPM을 낮춥니다. 구간이 바뀔 때마다 기본 능력치를 수정하면 배율이 중복 적용될 수 있어, 행동하는 순간에만 기본값에 해당 구간의 배율을 곱합니다.

[기존 동작](https://github.com/jinu217/KO/blob/6297c5cd41caa7df5b888c55099f5849f25a747b/Assets/Scripts/Player/PlayerStatus.cs#L60-L115) · [배율과 탈진 추가](https://github.com/jinu217/KO/commit/f047849350633b20346eebcb4f2eb10cfb1b4c9d) · [구간별 배율 계산](https://github.com/jinu217/KO/blob/dcb3c48c4328ce76ca9881230722f3de9f0224cd/Assets/Scripts/Player/PlayerStatus.cs#L128-L181)

<img src="{{ '/images/projects/knight-only-shop.jpg' | relative_url }}" alt="Knight Only의 NPC 장비 상점" width="1920" height="1080" loading="lazy" decoding="async">

장비를 바꿀 때도 기본 능력치에서 효과를 다시 계산합니다. 장비 상점과 대장간, 버프 상점이 공통으로 쓰는 기능은 `NPCShopBase`에 모았습니다.

<div class="case-back"><a href="#case-index">사례 목차로 ↑</a></div>

## 저장에 실패해도 현재 씬에서 계속 플레이하려면
{: #save-recovery }

팀원이 설계한 저장 구조에서는 출구를 통과할 때 다음 씬 이름을 영구 데이터에, 진입 위치 ID를 회차 데이터에 기록합니다. 저장에 실패해 한쪽만 되돌리면 다른 씬의 진입 위치를 참조할 수 있었습니다.

저장이 필요한 출구에서는 두 값을 함께 보관하고, 저장에 성공한 뒤에만 다음 씬을 비동기로 불러옵니다. **실패하면 두 값을 원래대로 돌리고 전환을 취소합니다.** 로딩 패널을 닫고 입력과 게임 시간, 오디오를 복원해 플레이어가 출구로 다시 들어갈 수 있게 했습니다.

[씬 전환과 위치 복원 코드](https://github.com/jinu217/KO/blob/dcb3c48c4328ce76ca9881230722f3de9f0224cd/Assets/Scripts/Core/SceneTransitionManager.cs#L162-L271)

### 저장 중 게임이 종료되면 어디까지 복구할 수 있을까

팀원이 만든 초기 버전은 파일 하나를 덮어썼습니다. 저는 새 데이터를 임시 파일에 먼저 쓰고, 기존 파일을 정상적으로 읽을 수 있을 때만 백업하도록 바꿨습니다. 손상된 데이터로 정상 백업을 덮어쓰는 일을 막기 위해서입니다.

Unity 6000.3.28f1 임시 프로젝트에서 코인을 10개, 20개 순서로 저장했습니다. 파일을 일부 잘라 내거나 비우고, 깨진 문자열이나 빈 JSON 객체도 넣어 봤습니다. 이런 경우를 포함해 **<span class="nowrap">저장·복구</span> 검사 21개를 모두 통과했습니다.**

- 임시 파일을 쓰다가 끊겼을 때는 본 파일에서 코인 20개를 읽었습니다.
- 본 파일이 손상되거나 사라졌을 때는 직전 백업에서 코인 10개를 되찾았습니다.
- 본 파일과 백업을 모두 읽을 수 없을 때는 예외 없이 `null`을 반환했습니다. 정상 백업이 없으면 복구할 수 없습니다.

[저장과 백업 복구 코드](https://github.com/jinu217/KO/blob/dcb3c48c4328ce76ca9881230722f3de9f0224cd/Assets/Scripts/Save/Manager/SaveSystem.cs#L85-L153) · [저장 안정화 커밋](https://github.com/jinu217/KO/commit/c9a3fb6d8663dc2c5f98b7377ab852be6515d0fb)

## 협업 기록

팀원들과 함께 수정하는 [핵심 스크립트 7개의 한국어 설명](https://github.com/jinu217/KO/commit/3104419e9b47690530ac1ca13dc079c929bb1d7e)을 보강하고, 두 곳에서 따로 설정하던 [적의 공격 타이머](https://github.com/jinu217/KO/commit/f4dd4dd9516c26c8bdc767ce69b738ce39ed1241)를 하나로 정리했습니다.
