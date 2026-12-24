---
title: "Tishoo"
type: project
order: 8
layout: case-study
lang: ko
slug: tishoo
commit_record: { date: "2026.12.24", branch: "dev", mine: 28, total: 30 }
permalink: /projects/tishoo/
date: 2025-11-30
last_modified_at: 2026-12-25
year: 2025
period: "2025.08–11"
image: "/images/projects/tishoo.png"
thumbnail: "/images/projects/tishoo.png"
cover: "/images/projects/tishoo.png"
cover_width: 899
cover_height: 590
cover_alt: "Tishoo의 홈, 모집 중인 프로젝트 목록과 마이페이지 화면"
thumbnail_alt: "Tishoo 프로젝트 모집과 프로필 화면"
label: "담당 구현"
role: "7인 팀 · 프로그래머 1명"
technologies: [PHP, JavaScript, MySQL, MariaDB]
code: "https://github.com/jinu217/sideproject/tree/dev"
demo: ""
excerpt: "프로젝트 팀원을 찾고 함께 일한 동료에게 후기를 남기는 웹 서비스입니다. 모집 화면과 프로필을 PHP 서버와 데이터베이스에 연결하고 학교 클라우드에 배포했습니다."
resume_line: "PHP·JavaScript·MySQL/MariaDB / 팀원 모집, 동료 후기 집계, 클라우드 배포"
pdf_start: 29
pdf_end: 29
appendix_start: 48
appendix_end: 48
---

## 팀원 모집과 동료 후기

기업 연계 수업에서 기획자 2명, 디자이너 4명과 함께 만들었습니다. 저는 프로젝트 검색과 등록 화면을 구현하고 사용자, 프로젝트, 참여 정보, 후기 테이블을 설계했습니다. 각 후기를 프로젝트에 연결해 어떤 팀에서 함께 일했는지도 확인할 수 있습니다.

## 평균이 같은데 긍정 비율은 왜 다를까?

평점이 **4점 이상**인 후기를 긍정 후기로 집계합니다. 프로필에 평균 평점과 긍정 비율을 함께 표시하면 평균이 4점이어도 세 사람이 모두 4점을 줬는지, 평가가 엇갈렸는지 구분할 수 있습니다.

- **5점, 5점, 2점**이면 평균 4.0점에 긍정 비율은 <span class="nowrap">67%입니다</span>.
- **4점, 4점, 4점**이면 같은 평균 4.0점이지만 긍정 비율은 <span class="nowrap">100%입니다</span>.
- **후기가 없으면** 나눗셈을 건너뛰고 평균 0.0점, 긍정 비율 <span class="nowrap">0%로</span> 표시합니다.

프로필 점수는 5점 만점의 평균 평점에 20을 곱해 반올림합니다. 앞의 두 사례는 모두 80점입니다.

PHP에서 입력값을 쿼리에 바인딩해 후기를 저장합니다. 프로필을 열면 사용자 ID로 그 사람이 받은 후기를 조회합니다. 각 후기에 연결된 작성자 ID와 프로젝트 ID로 작성자 이름과 프로젝트 제목을 불러와 최신순으로 보여 줍니다.

[후기 조회와 집계](https://github.com/jinu217/sideproject/blob/1f6d4e2a5830e17113519ef9419b671a61682c67/page/view/09_view.php#L55-L95) · [프로필 점수 변환](https://github.com/jinu217/sideproject/blob/1f6d4e2a5830e17113519ef9419b671a61682c67/page/view/09_view.php#L145-L147)

## 배포와 운영

학교 클라우드 서버에 배포한 뒤 오류가 생기면 먼저 화면에서 보낸 값과 PHP가 처리한 값을 비교했습니다. 이어서 DB 조회 결과와 서버 상태를 확인했습니다. 프로필 정보가 비어 있을 때는 기본 이미지를 표시하도록 했습니다.
