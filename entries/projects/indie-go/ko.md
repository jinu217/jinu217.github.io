---
title: "윷 아레나"
type: project
order: 4
featured: true
featured_type: "온라인·로컬 윷놀이"
case_id: gamepad
case_label: "팀전 패드 입력"
pdf_start: 19
pdf_end: 23
appendix_start: 41
appendix_end: 43
layout: case-study
lang: ko
slug: indie-go
permalink: /projects/indie-go/
date: 2026-04-01
year: 2026
period: "2026.04–진행 중"
image: "/images/projects/indie-go.jpg"
thumbnail: "/images/projects/indie-go.jpg"
cover: "/images/projects/indie-go.jpg"
cover_alt: "윷 아레나 타이틀과 플레이 모드 선택"
thumbnail_alt: "윷 아레나 타이틀과 플레이 모드 선택"
label: "역할"
role: "8인 팀 · PM 겸 프로그래머"
technologies: [Unity, "C#", Input System]
code: "https://github.com/jinu217/HK-INDIE-GO/tree/53f5cb878dd81836ab995218db8935498967a208"
demo: ""
excerpt: "온라인과 로컬에서 즐기는 윷놀이 게임입니다. 개발자 4명의 작업을 조율하고 공통 데이터, 화면 전환, 캐릭터 선택, 윷 던지기와 설정을 맡았습니다."
featured_summary: "팀전에서 3P 차례에도 1P 패드로 윷이 던져졌습니다. 현재 차례인 참가자 번호로 패드를 찾아 입력을 분리했습니다."
resume_line: "온라인·로컬 윷놀이 / PM, 공통 데이터 설계, 팀전 패드 입력, 윷 착지 연출과 UI"
---

## 프로젝트와 역할

윷 아레나(Indie Go)는 기획 2명, 개발 4명, 디자인 2명이 함께 만드는 게임입니다. PM 겸 프로그래머로 로비에서 경기 종료까지의 화면 흐름을 설계하고 UI, 윷 던지기와 설정을 구현했습니다. 팀원들과 창업 캠프에서 플레이 가능한 버전을 시연했습니다.

## 3P 차례에 1P 패드로 윷이 던져진 이유
{: #gamepad }

2인 1조 모드에서 1P와 3P를 한 팀으로 배정했습니다. 두 사람이 같은 캐릭터를 쓰다 보니 캐릭터 번호로 장치를 찾으면 3P 차례에도 1P의 패드가 선택됐습니다.

**현재 차례인 참가자 번호**를 먼저 읽고, 참가자 정보가 없을 때만 캐릭터 번호로 패드를 찾도록 바꿨습니다. 패드로 참가한 첫 프레임은 건너뜁니다. 던지기 대기 상태에서만 입력을 받고, 스킬을 고르는 동안에는 무시합니다.

가상 패드로 3P 차례에 1P와 3P가 차례로 던지기 버튼을 누르는 상황을 재현했습니다. 1P의 입력은 무시됐고 3P의 패드로만 윷이 던져졌습니다.

[첫 수정](https://github.com/jinu217/HK-INDIE-GO/blob/7004f77665e279dea249d052c8dc36d6a45cceaa/unity/INDIE-GO/Assets/Scripts/InGame/InGamePieceDebugController.cs#L288-L301) · [현재 참가자의 패드로 던지기 요청](https://github.com/jinu217/HK-INDIE-GO/blob/53f5cb878dd81836ab995218db8935498967a208/unity/INDIE-GO/Assets/Character/Char_Scripts/CharacterPieceInteractionController.cs#L148-L189)

![캐릭터 선택 화면에서 참가자마다 입력 장치와 선택 상태를 관리합니다.]({{ '/images/projects/indie-go-selection.jpg' | relative_url }})

## 개발자 네 명이 함께 쓰는 데이터
{: #team-mode }

각자 맡은 화면을 동시에 개발할 수 있도록 보드·규칙·플레이어·턴·윷 결과·시작 설정을 공통 정의 6개로 나눴습니다. 저는 `dev/UI`에서 타이틀과 인게임 설정을 개발하고 11월 13일과 15일에 각각 `develop`에 병합했습니다.

로비에서 고른 팀전 모드는 `RoomSettingsData.teamMode`에서 `GameStartSettings.teamMode`로 전달합니다. AI를 활용해 인게임 담당자가 값을 읽는 위치와 사용 예시를 문서로 정리했습니다. 팀별 승리 규칙은 인게임 담당자가, 온라인 대전은 팀원이 `dev/PhotonFusion`에서 구현했습니다.

[공통 정의 6개](https://github.com/jinu217/HK-INDIE-GO/commit/8ed3af3d18e090a8949fe1bd64d4900ae1c824e0) · [팀전 모드 전달 문서](https://github.com/jinu217/HK-INDIE-GO/commit/c7348ba04423b46489ced0a1c6646df80a44d3ae) · [타이틀 설정 병합](https://github.com/jinu217/HK-INDIE-GO/commit/87582a7117bc6aa013683fe4abb867c6e81e8aa0) · [인게임 설정 병합](https://github.com/jinu217/HK-INDIE-GO/commit/c42a3cc47f357e6eb46d937b96500b72ecd8379d) · [온라인 대전 검증](https://github.com/jinu217/HK-INDIE-GO/blob/0332b31593b737e80415437e58cdf1b505b9b8d7/unity/INDIE-GO/Assets/Scripts/OnlineService/OnlineMatchChanges.md#L220-L232)

## 윷의 결과와 착지 면을 맞추는 방법

![윷을 던진 뒤 원판 위에 착지하는 모습]({{ '/images/projects/indie-go-yut.jpg' | relative_url }})

물리 충돌로 윷이 판 밖으로 튀거나 결과가 모호해지는 상황을 피하려고 먼저 결과를 정한 뒤 궤적과 착지 자세를 계산했습니다. 예를 들어 ‘개’라면 윷 두 개를 180도 돌려 평평한 면이 두 개 보이도록 합니다. 네 개가 하나씩 떨어지는 경우부터 동시에 떨어지는 경우까지 8가지 중 하나를 고릅니다.

윷 하나를 놓을 때마다 후보 위치 80개를 비교합니다. 이미 놓인 윷과 접촉점이 없으면 기울기는 항상 0인데도 같은 자세를 25번 계산하고 있었습니다. 이 경우 중심 높이를 윷 두께의 절반으로 정하고 즉시 반환해 **후보 하나당 기울기 탐색 25회를 생략**했습니다. 접촉점이 있으면 최대 25개 각도를 비교해 다른 윷을 파고들지 않는 자세를 찾습니다.

검증용 시드 100개로 판 관통과 원판 이탈을 검사했습니다. 윷끼리 겹치는 표본 1,520곳에서 높이 조건을 통과했고, 백도부터 모까지 여섯 결과의 면도 확인했습니다.

[착지 순서](https://github.com/jinu217/HK-INDIE-GO/blob/53f5cb878dd81836ab995218db8935498967a208/unity/INDIE-GO/Assets/Scripts/Managers/YutThrowManager.cs#L330-L377) · [결과별 면 배치](https://github.com/jinu217/HK-INDIE-GO/blob/53f5cb878dd81836ab995218db8935498967a208/unity/INDIE-GO/Assets/Scripts/Managers/YutThrowManager.cs#L391-L430) · [착지 자세 계산](https://github.com/jinu217/HK-INDIE-GO/blob/41628fd59bbbcca33131b75f595a2bf116cae589/unity/INDIE-GO/Assets/Scripts/Managers/YutLandingSolver.cs#L28-L103) · [최적화 전후](https://github.com/jinu217/HK-INDIE-GO/commit/41628fd59bbbcca33131b75f595a2bf116cae589) · [검증 코드](https://github.com/jinu217/HK-INDIE-GO/blob/41628fd59bbbcca33131b75f595a2bf116cae589/unity/INDIE-GO/Assets/Scripts/Test/YutLandingChecks.cs#L14-L67)

## 입력과 설정을 검사하는 107개 테스트
{: #input-tests }

![윷 아레나에서 연출 속도와 글자 크기를 조절하는 설정 화면]({{ '/images/projects/indie-go-settings.jpg' | relative_url }})

연출 속도를 1배와 1.5배 중 고르면 말 이동과 윷 던지기에 함께 적용됩니다. UI 글자 크기는 세 단계로 나누고 설정 화면에서 미리 볼 수 있게 했습니다.

Unity 플레이 모드에서 가상 키보드와 마우스, 패드를 연결해 아래 검사 107개를 모두 통과했습니다. 앞서 소개한 3P 패드 오류는 별도 시나리오로 확인했습니다.

- [게임 입력 36개](https://github.com/jinu217/HK-INDIE-GO/blob/53f5cb878dd81836ab995218db8935498967a208/unity/INDIE-GO/Assets/Scripts/Test/GameInputVerification.cs#L114-L216) — 패드별 입력 분리와 재연결
- [설정 화면 38개](https://github.com/jinu217/HK-INDIE-GO/blob/53f5cb878dd81836ab995218db8935498967a208/unity/INDIE-GO/Assets/Scripts/Editor/SettingsUIVerification.cs#L35-L111) — 해상도 선택과 적용 전 상태 유지
- [인게임 설정 33개](https://github.com/jinu217/HK-INDIE-GO/blob/53f5cb878dd81836ab995218db8935498967a208/unity/INDIE-GO/Assets/Scripts/Test/InGameSettingsVerification.cs#L77-L152) — 설정 창이 열린 동안 던지기 입력 차단, 글자 크기 즉시 저장

## 순위표와 음량 설정

개인전은 참가자별 순위와 점수를, 팀전은 우승 팀의 두 참가자와 팀별 점수를 표시합니다. 같은 캐릭터를 쓰는 팀원도 참가자 번호로 구분합니다. 두 팀 중 우승 팀 정보만 전달되면 다른 팀은 2위로 표시합니다.

배경 음악과 클릭음에는 전체 음량과 각 채널 음량을 곱하고, 토글음에는 전체 음량만 적용합니다. 전체 0.8, 배경 음악 0.5에 클릭음을 음소거하면 배경 음악은 0.4, 클릭음은 0, 토글음은 0.8로 재생됩니다.

[개인전 순위](https://github.com/jinu217/HK-INDIE-GO/blob/53f5cb878dd81836ab995218db8935498967a208/unity/INDIE-GO/Assets/Scripts/UI/GameEndImageOverlay.cs#L143-L177) · [팀전 순위](https://github.com/jinu217/HK-INDIE-GO/blob/53f5cb878dd81836ab995218db8935498967a208/unity/INDIE-GO/Assets/Scripts/UI/GameEndImageOverlay.cs#L179-L236) · [채널별 음량](https://github.com/jinu217/HK-INDIE-GO/blob/53f5cb878dd81836ab995218db8935498967a208/unity/INDIE-GO/Assets/Scripts/Managers/AudioManager.cs#L221-L236) · [설정 저장](https://github.com/jinu217/HK-INDIE-GO/blob/53f5cb878dd81836ab995218db8935498967a208/unity/INDIE-GO/Assets/Scripts/Managers/AudioManager.cs#L144-L165)

## 작업 기록

2026년 12월 24일 기준 `dev/UI` 브랜치에서 병합 커밋을 제외한 220개 중 제 계정으로 작성한 커밋은 96개(43.6%)입니다. AI로 구현한 코드도 포함됩니다. 담당 범위와 데이터 전달 방식을 정하고 기능을 연결한 뒤 플레이와 검사 스크립트로 결과를 검증했습니다.
