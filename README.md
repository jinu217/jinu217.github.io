# 김진우 | 게임 클라이언트 포트폴리오

게임 클라이언트 프로그래머 김진우의 범용 이력서형 개인 홈페이지입니다. 첫 화면은 이력서 요약, `/work/`는 전체 프로젝트 목록, `/projects/.../`는 구현 사례를 보여줍니다. 회사별 자기소개서는 이 사이트에 고정하지 않고 별도로 작성합니다.

## 내용 수정

- 이름, GitHub 주소, 사이트 주소: `_config.yml`
- 첫 화면의 이력서 요약과 기술 목록: `_includes/page-home.html`
- 프로젝트별 상세 내용과 코드 링크는 `entries/projects/<프로젝트>/ko.md`에서 관리합니다.
  - 메인의 담당 업무와 전체 프로젝트 목록은 `order`가 작은 순으로 표시합니다. 진행 중인 프로젝트는 시작 월이 최근인 순으로 먼저 두고, 완료된 프로젝트는 종료 월이 최근인 순으로 번호를 매깁니다. 종료 월이 같으면 기존 순서를 유지합니다.
  - 대표 프로젝트는 `featured: true`인 항목만 `featured_order` 순으로 표시합니다. `case_id`는 상세 본문의 대표 사례 제목 ID와 일치해야 합니다.
- 소개 페이지와 메뉴 문구: `_data/locales/ko.yml`
- 디자인: `css/jinwoo.css`
- 플레이 화면 이미지: `images/projects/`
- 원본 상세 자료: `files/kim-jinwoo-portfolio.pdf`. 교체할 때 `_config.yml`의 `author.cv` 버전 값과 `portfolio_pages`, 프로젝트별 `pdf_start`, `pdf_end`, `appendix_start`, `appendix_end`를 확인합니다.

대표 프로젝트의 썸네일과 표지에는 게임의 첫 타이틀 화면을 사용합니다. 플레이와 설정 화면은 관련 기능을 설명하는 본문에 배치합니다. 공개 저장소가 없는 프로젝트는 `code`를 비워 둡니다.

## GitHub Pages 배포

1. `jinu217.github.io`라는 이름의 GitHub 저장소를 만듭니다. 다른 이름을 쓰려면 `_config.yml`의 `url`, `baseurl`, `repository`를 그 주소에 맞게 수정합니다.
2. 이 폴더의 파일을 저장소 `main` 브랜치에 올립니다.
3. 저장소 **Settings → Pages → Build and deployment → Source**에서 **GitHub Actions**를 선택합니다.
4. `.github/workflows/pages.yml`이 Jekyll 사이트를 빌드하고 배포합니다.

로컬 Jekyll 환경이 있으면 `bundle install` 후 `bundle exec jekyll serve`로 확인할 수 있습니다.

## 출처

사이트 구조는 [Andrei-Stefan20/developer-portfolio-template](https://github.com/Andrei-Stefan20/developer-portfolio-template)의 MIT 템플릿을 바탕으로 수정했습니다. 템플릿 저작권 고지는 `LICENSE`에 유지했습니다.
