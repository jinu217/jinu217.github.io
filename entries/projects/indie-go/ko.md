---
title: "윷 아레나"
type: project
order: 2
featured: true
featured_order: 4
featured_type: "온라인·로컬 윷놀이"
case_id: yut-landing
case_label: "윷의 결과와 착지 면"
pdf_start: 19
pdf_end: 23
appendix_start: 41
appendix_end: 43
layout: case-study
lang: ko
slug: indie-go
commit_record: { date: "2026.12.24", branch: "dev/UI", mine: 96, total: 220, ai: true }
case_sections:
  - { id: team-mode, label: "공통 데이터" }
  - { id: yut-landing, label: "윷 착지" }
  - { id: gamepad, label: "패드 입력" }
  - { id: input-tests, label: "자동 검사" }
permalink: /projects/indie-go/
date: 2026-04-01
last_modified_at: 2026-12-25
year: 2026
period: "2026.04–진행 중"
image: "/images/projects/indie-go.jpg"
thumbnail: "/images/projects/indie-go.jpg"
cover: "/images/projects/indie-go.jpg"
cover_width: 1280
cover_height: 720
cover_alt: "윷 아레나 타이틀과 플레이 모드 선택"
thumbnail_alt: "윷 아레나 타이틀과 플레이 모드 선택"
label: "역할"
role: "8인 팀 · PM 겸 프로그래머"
technologies: [Unity, "C#", Windows]
code: "https://github.com/jinu217/HK-INDIE-GO/tree/53f5cb878dd81836ab995218db8935498967a208"
demo: ""
excerpt: "온라인과 로컬에서 즐기는 윷놀이 게임입니다. PM 겸 프로그래머로 개발자 네 명의 작업을 조율하고, 로비와 경기 화면이 공유할 데이터 구조와 윷 던지기 연출을 설계했습니다."
featured_summary: "‘개’가 나오면 평평한 면이 두 개 보여야 합니다. 윷 던지기 결과를 먼저 정한 뒤 그에 맞춰 윷 네 개의 궤적과 착지 자세를 계산했습니다."
resume_line: "Unity·C# / 개발자 4명의 작업 조율, 공통 데이터 설계, 윷 착지 연출과 팀전 입력"
---

윷 아레나(Indie Go)는 기획자 2명, 개발자 4명, 디자이너 2명이 함께 만드는 게임입니다. 창업 캠프에서 팀원들과 플레이 가능한 버전을 시연했습니다.

## 개발자 네 명이 함께 쓰는 데이터
{: #team-mode }

로비와 경기 화면을 동시에 개발하려면 로비에서 고른 설정을 경기 화면에 어떻게 넘길지 먼저 정해야 했습니다. 개발자 네 명의 역할을 나누고 공통 데이터는 **보드, 규칙, 플레이어, 턴, 윷 결과, 시작 설정** 여섯 가지로 구분했습니다.

예를 들어 로비에서 고른 팀전 설정은 `RoomSettingsData.teamMode`에서 `GameStartSettings.teamMode`로 넘깁니다. 저는 AI의 도움을 받아 경기 화면에서 이 값을 읽는 위치와 사용 예시를 문서로 정리해 공유했습니다. 경기 담당자는 이 값을 받아 팀별 승리 규칙을 구현했습니다. 온라인 대전은 팀원이 `dev/PhotonFusion`에서 개발했습니다.

저는 로비부터 경기 종료까지 화면 흐름을 설계하고 캐릭터 선택과 윷 던지기를 구현했습니다. `dev/UI`에서 개발한 타이틀 화면 설정은 11월 13일, 경기 중 설정은 15일에 각각 `develop`에 병합했습니다.

[공통 데이터 여섯 종류](https://github.com/jinu217/HK-INDIE-GO/commit/8ed3af3d18e090a8949fe1bd64d4900ae1c824e0) · [팀전 모드 전달 문서](https://github.com/jinu217/HK-INDIE-GO/commit/c7348ba04423b46489ced0a1c6646df80a44d3ae) · [타이틀 설정 병합](https://github.com/jinu217/HK-INDIE-GO/commit/87582a7117bc6aa013683fe4abb867c6e81e8aa0) · [인게임 설정 병합](https://github.com/jinu217/HK-INDIE-GO/commit/c42a3cc47f357e6eb46d937b96500b72ecd8379d) · [온라인 대전 검증](https://github.com/jinu217/HK-INDIE-GO/blob/0332b31593b737e80415437e58cdf1b505b9b8d7/unity/INDIE-GO/Assets/Scripts/OnlineService/OnlineMatchChanges.md#L220-L232)

## 윷의 결과와 착지 면을 맞추는 방법
{: #yut-landing }

<img src="{{ '/images/projects/indie-go-yut.jpg' | relative_url }}" alt="윷 두 개의 평평한 면이 위로 오게 떨어진 ‘개’ 장면" width="1600" height="900" loading="lazy" decoding="async">

윷끼리 부딪히면 판 밖으로 튀거나 어느 면이 위인지 알아보기 어려울 수 있습니다. 그래서 결과를 먼저 정한 뒤 궤적과 착지 자세를 계산했습니다. <span class="nowrap">‘개’라면</span> 윷 두 개를 180도 돌려 평평한 면이 위로 오게 합니다. 착지 순서는 하나씩 떨어지는 경우부터 넷이 동시에 떨어지는 경우까지 8가지 중 하나를 고릅니다.

윷 하나를 놓을 때마다 후보 위치 80개를 비교합니다. 이미 놓인 윷과 닿지 않으면 기울기는 항상 0인데, 이때도 같은 자세를 25번씩 계산하고 있었습니다.

다른 윷과 닿지 않으면 중심 높이를 윷 두께의 절반으로 정하고 **기울기 탐색 25회를 건너뜁니다**. 접촉점이 있을 때만 최대 25개 각도를 비교해 다른 윷을 파고들지 않는 자세를 찾습니다.

검증용 시드 100개로 검사했을 때 윷이 판을 뚫거나 판 밖으로 나간 경우는 없었습니다. 위에서 봤을 때 윷이 겹치는 지점 1,520곳에서 두 윷의 높이를 비교했습니다. 검사한 지점에서는 윷이 서로 파고들지 않았습니다. 백도부터 모까지 여섯 가지 결과에 맞게 윗면이 보이는지도 확인했습니다.

[착지 순서](https://github.com/jinu217/HK-INDIE-GO/blob/53f5cb878dd81836ab995218db8935498967a208/unity/INDIE-GO/Assets/Scripts/Managers/YutThrowManager.cs#L330-L377) · [결과별 면 배치](https://github.com/jinu217/HK-INDIE-GO/blob/53f5cb878dd81836ab995218db8935498967a208/unity/INDIE-GO/Assets/Scripts/Managers/YutThrowManager.cs#L391-L430) · [착지 자세 계산](https://github.com/jinu217/HK-INDIE-GO/blob/41628fd59bbbcca33131b75f595a2bf116cae589/unity/INDIE-GO/Assets/Scripts/Managers/YutLandingSolver.cs#L28-L103) · [최적화 전후](https://github.com/jinu217/HK-INDIE-GO/commit/41628fd59bbbcca33131b75f595a2bf116cae589) · [검증 코드](https://github.com/jinu217/HK-INDIE-GO/blob/41628fd59bbbcca33131b75f595a2bf116cae589/unity/INDIE-GO/Assets/Scripts/Test/YutLandingChecks.cs#L14-L67)

<div class="case-back"><a href="#case-index">사례 목차로 ↑</a></div>

## 3P 차례에 1P 패드로 윷이 던져진 이유
{: #gamepad }

<img src="{{ '/images/projects/indie-go-selection.jpg' | relative_url }}" alt="캐릭터 선택 화면에서 참가자마다 입력 장치와 선택 상태를 관리합니다." width="1280" height="720" loading="lazy" decoding="async">

2인 1조 모드에서 1P와 3P를 같은 팀으로 배정하자 3P 차례에도 1P 패드로 윷이 던져졌습니다. 두 사람이 캐릭터 하나를 공유하는데, 패드를 찾을 때 캐릭터 번호만 쓰고 있어 두 사람을 구분할 수 없었습니다.

**현재 차례인 참가자의 번호**로 패드를 찾고, 참가자 정보가 없을 때만 캐릭터 번호를 쓰도록 바꿨습니다. 패드로 참가할 때 누른 버튼은 윷 던지기로 처리하지 않습니다. 던지기 대기 상태에서만 입력을 받고, 스킬을 고르는 동안에는 무시합니다.

수정 후 가상 패드로 3P 차례에 1P가 먼저 던지기 버튼을 누르고 이어서 3P가 누르는 상황을 재현했습니다. 1P의 입력은 무시됐고 3P의 패드로만 윷이 던져졌습니다.

[첫 수정](https://github.com/jinu217/HK-INDIE-GO/blob/7004f77665e279dea249d052c8dc36d6a45cceaa/unity/INDIE-GO/Assets/Scripts/InGame/InGamePieceDebugController.cs#L288-L301) · [현재 참가자의 패드로 던지기 요청](https://github.com/jinu217/HK-INDIE-GO/blob/53f5cb878dd81836ab995218db8935498967a208/unity/INDIE-GO/Assets/Character/Char_Scripts/CharacterPieceInteractionController.cs#L148-L189)

## 입력과 설정을 107개 항목으로 나눠 자동 검사했습니다
{: #input-tests }

<img src="{{ '/images/projects/indie-go-settings.jpg' | relative_url }}" alt="윷 아레나에서 연출 속도와 글자 크기를 조절하는 설정 화면" width="1090" height="688" loading="lazy" decoding="async">

연출 속도를 1배 또는 1.5배로 설정하면 말 이동과 윷 던지기에 함께 적용됩니다. UI 글자 크기는 세 단계로 나누고 설정 화면에서 미리 볼 수 있게 했습니다.

Unity 플레이 모드에서 Input System의 가상 키보드·마우스·패드로 게임 입력을 재현했습니다. 설정 화면에서는 버튼 이벤트를 직접 실행해 변경 사항과 저장값을 확인했습니다.

아래 107개 항목은 모두 통과했습니다. 3P 차례에 1P 패드로 윷이 던져지던 문제는 별도 시나리오로 확인했습니다.

- [게임 입력 36개](https://github.com/jinu217/HK-INDIE-GO/blob/53f5cb878dd81836ab995218db8935498967a208/unity/INDIE-GO/Assets/Scripts/Test/GameInputVerification.cs#L104-L216): 패드별 입력 분리와 재연결
- [설정 화면 38개](https://github.com/jinu217/HK-INDIE-GO/blob/53f5cb878dd81836ab995218db8935498967a208/unity/INDIE-GO/Assets/Scripts/Editor/SettingsUIVerification.cs#L34-L138): 해상도 선택과 적용 전 상태 유지
- [인게임 설정 33개](https://github.com/jinu217/HK-INDIE-GO/blob/53f5cb878dd81836ab995218db8935498967a208/unity/INDIE-GO/Assets/Scripts/Test/InGameSettingsVerification.cs#L65-L152): 설정 창이 열린 동안 던지기 입력 차단, 글자 크기 즉시 저장

## 순위표와 음량 설정

개인전에서는 참가자별 순위와 점수를, 팀전에서는 우승 팀의 두 참가자와 팀별 점수를 표시합니다. 같은 캐릭터를 쓰는 두 사람은 참가자 번호로 구분합니다. 두 팀 중 우승 팀 정보만 있으면 나머지 팀을 2위로 표시합니다.

배경 음악과 클릭음의 크기는 전체 음량에 각 채널의 음량을 곱해 정합니다. 토글음에는 전체 음량만 적용합니다.

[개인전 순위](https://github.com/jinu217/HK-INDIE-GO/blob/53f5cb878dd81836ab995218db8935498967a208/unity/INDIE-GO/Assets/Scripts/UI/GameEndImageOverlay.cs#L143-L177) · [팀전 순위](https://github.com/jinu217/HK-INDIE-GO/blob/53f5cb878dd81836ab995218db8935498967a208/unity/INDIE-GO/Assets/Scripts/UI/GameEndImageOverlay.cs#L179-L236) · [채널별 음량](https://github.com/jinu217/HK-INDIE-GO/blob/53f5cb878dd81836ab995218db8935498967a208/unity/INDIE-GO/Assets/Scripts/Managers/AudioManager.cs#L221-L236) · [설정 저장](https://github.com/jinu217/HK-INDIE-GO/blob/53f5cb878dd81836ab995218db8935498967a208/unity/INDIE-GO/Assets/Scripts/Managers/AudioManager.cs#L144-L165)
