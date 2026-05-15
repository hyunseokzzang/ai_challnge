# 웹 표준 · 마크업

## 목표

- **W3C Markup Validation Service** 기준 **Error 0**.
- HTML **Living Standard** 권장 관행에 맞는 시맨틱 구조.
- 표현은 **CSS**로; HTML은 정보 구조·의미에 집중한다.

## 필수 관행

1. **문서 타입·인코딩**  
   유효한 HTML5 `doctype`, `charset="utf-8"`, `lang`(페이지 주 사용 언어; 다국어는 구간별 `lang`)을 둔다.

2. **시맨틱 랜드마크**  
   `header` / `nav` / `main` / `footer` / `aside` 등을 **페이지당 한 번씩 논리에 맞게** 사용한다. `main`은 문서당 하나가 기본이다.

3. **제목 계층**  
   `h1`~`h6` 순서를 건너뛰지 않는다. 페이지당 `h1`은 보통 하나(디자인 예외 시 `docs/product-specs`에 기록).

4. **인라인 스타일·구식 속성**  
   업무상 불가피한 경우를 제외하고 `style=""`, 표 프레젠테이션용 `width`/`bgcolor` 등 **HTML 속성으로 보이는 설계**를 피한다.

5. **커스텀 위젯**  
   `div`만으로 버튼·탭을 만들 때는 **`docs/ACCESSIBILITY_KWCAG22.md`**의 키보드·역할·상태 요구를 동시에 만족시킨다.

## W3C 검증

- 배포·반출 전 **대표 URL** 또는 빌드 산출 HTML을 [W3C Validator](https://validator.w3.org/)에 넣어 **Errors: 0**을 확인한다.
- 일괄 검사가 필요하면 팀 표준 방법(온라인·브라우저 확장·**별도 CI** 등)을 `docs/references/index.md` 또는 실행 계획에 적는다.

## CSS — W3C 검증

- 릴리스 전 대표 스타일시트를 [W3C CSS Validator](https://jigsaw.w3.org/css-validator/)에 제출(또는 URL 검사)한다.
- **Error 0**을 기본으로 하고, Warning 허용 범위는 `docs/QUALITY_SCORE.md`에 둔다.

## Warning 정책

- 기본: **Error는 0**, Warning은 제품 정책에 따라 허용 목록을 `docs/QUALITY_SCORE.md`에 둔다.
- 허용하지 않는 Warning(예: 중복 `id`, 잘못된 중첩)은 Error와 동일하게 취급한다.
