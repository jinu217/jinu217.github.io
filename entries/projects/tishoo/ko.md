---
title: "Tishoo"
type: project
order: 8
layout: case-study
lang: ko
slug: tishoo
permalink: /projects/tishoo/
date: 2025-11-30
year: 2025
period: "2025.08–11"
image: "/images/projects/tishoo.png"
thumbnail: "/images/projects/tishoo.png"
cover: "/images/projects/tishoo.png"
cover_alt: "Tishoo의 홈, 모집 중인 프로젝트 목록과 마이페이지 화면"
thumbnail_alt: "Tishoo 프로젝트 모집과 프로필 화면"
label: "담당 구현"
role: "7인 팀 · 단독 개발자"
technologies: [PHP, JavaScript, MySQL, MariaDB]
code: "https://github.com/jinu217/sideproject/tree/dev"
demo: ""
excerpt: "프로젝트 팀원을 찾는 웹 서비스입니다. 7인 팀의 유일한 개발자로 화면, PHP 서버와 데이터베이스를 연결하고 학교 클라우드 서버에 배포했습니다."
resume_line: "PHP·JavaScript·MySQL/MariaDB / 프로젝트 모집, 동료 후기와 프로필 점수, 서버 배포"
pdf_start: 29
pdf_end: 29
appendix_start: 48
appendix_end: 48
---

## 프로젝트와 담당 범위

기업 연계 수업에서 기획자 2명, 디자이너 4명과 협업했습니다. 개발을 혼자 맡아 프로젝트를 찾거나 새로 만드는 화면과 프로필, 동료 후기 기능을 구현했습니다. 사용자와 프로젝트, 참여 정보, 후기 테이블을 설계하고 학교 클라우드 서버에 직접 배포했습니다.

## 동료 후기를 프로필에 반영하는 과정

PHP에서 입력값을 쿼리에 바인딩해 후기를 저장합니다. 프로필에서는 후기를 받은 사용자의 ID로 조회하고, 작성자와 프로젝트는 각각의 ID로 연결해 작성자 이름과 프로젝트 제목을 함께 불러옵니다. 후기는 최신순으로 표시합니다.

프로필에는 평균 평점과 함께 4점 이상을 받은 후기의 비율을 표시합니다. 평균이 같아도 후기의 분포에 따라 긍정 비율이 달라집니다.

- **5점, 5점, 2점**을 받으면 평균 4.0점이고 세 명 중 두 명이 4점 이상을 줘 긍정 비율은 67%입니다.
- **4점, 4점, 4점**을 받으면 평균 4.0점이고 세 명 모두 4점 이상을 줘 긍정 비율은 100%입니다.
- **후기가 없으면** 나눗셈을 건너뛰고 평균 0.0점, 긍정 비율 0%로 표시합니다.

프로필 점수는 5점 만점의 평균 평점에 20을 곱해 반올림합니다. 앞의 두 사례는 모두 80점입니다.

[후기 조회와 집계](https://github.com/jinu217/sideproject/blob/1f6d4e2a5830e17113519ef9419b671a61682c67/page/view/09_view.php#L55-L95) · [프로필 점수 변환](https://github.com/jinu217/sideproject/blob/1f6d4e2a5830e17113519ef9419b671a61682c67/page/view/09_view.php#L145-L147)

## 배포와 운영

배포 후 오류가 생기면 화면에서 보낸 값, PHP에서 처리한 값, DB 조회 결과, 서버 상태를 순서대로 확인했습니다. 프로필 정보가 비어 있을 때는 기본 이미지를 표시하도록 했습니다.

2026년 12월 24일 기준 `dev` 브랜치에서 병합을 제외한 30개 커밋 중 제 계정으로 작성한 커밋은 28개(93.3%)입니다.
