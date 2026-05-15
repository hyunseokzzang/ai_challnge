# JS · CSS 검증 · 런타임 유효성 · 기능 점검

이 하네스는 **`package.json` / npm / Node 기반 CLI를 두지 않는다.**  
스타일·스크립트 품질은 **웹 표준 검사기·브라우저·수동 체크리스트**(및 팀이 **별도** 쓰는 IDE 확장 등)로 맞춘다.

Stylelint·ESLint는 **Node 생태계 도구**이므로, 이 저장소 기본 경로에는 포함하지 않는다. 팀이 다른 저장소·글로벌 설치·CI에서 쓰면 그 절차만 외부 RUNBOOK에 적는다.

## 1. CSS — W3C CSS 검증

- **목적**: 문법·표준 위반을 **서버 검사기**로 걸러 **일관된 품질**을 유지한다.
- **게이트**: 반출 전 [W3C CSS Validator](https://jigsaw.w3.org/css-validator/)로 대표 CSS(또는 URL)를 검사하고, 정책에 따른 **Error 0**(또는 허용 목록)을 만족한다. 세부는 [WEB_STANDARDS.md](./WEB_STANDARDS.md).
- **보완**: 토큰·네이밍 일관성은 [FRONTEND.md](./FRONTEND.md)와 Figma 스펙 대조.

## 2. JavaScript — 코드 품질·정적 검토 (Node 없이)

| 방법 | 용도 |
|------|------|
| **소스 리뷰 체크리스트** | 전역 오염 최소화, `const`/`let`, 비동기 오류 처리, DOM 조작 전 존재 확인 등. 팀 항목을 [FRONTEND.md](./FRONTEND.md)에 둔다. |
| **엄격 모드** | 스크립트는 `'use strict';` 또는 `type="module"` 등 **표준 한정 실행**을 기본으로 한다. |
| **JSLint** | [JSLint](https://www.jslint.com/) 등 **브라우저 기반** 도구로 샘플·파일을 점검할 수 있다. 계약상 필수면 수용 기준에 “대상 파일·주기”를 적는다. |
| **IDE** | Cursor/VS Code 등에서 문법 강조·기본 진단을 활용한다(프로젝트에 Node가 없어도 됨). |

**ESLint·Stylelint**를 반드시 쓸 경우: 이 repo가 아닌 **팀 공통 템플릿**이나 **개인 환경**에 구성하고, 결과를 티켓/리포트에 남기면 된다.

## 3. JavaScript — “유효성 검사” (런타임)

- **HTML constraint validation**과 **`reportValidity()`** 등 표준 API를 우선한다.
- 커스텀 메시지는 **`ACCESSIBILITY_KWCAG22.md`**에 맞게 스크린리더·포커스를 점검한다.
- 서버 검증은 별도; 클라이언트 검증은 UX용이다([SECURITY.md](./SECURITY.md) 참고).

## 4. 기능적 검토 (동작 확인)

- 주요 사용자 경로, **키보드만** 동일 동작, 로딩·실패·빈 데이터 예외.
- 리사이즈·텍스트 확대 시 레이아웃·터치 타깃.
- (선택) E2E 도구를 쓰면 **그 도구가 요구하는 런타임**(Node 등)은 **그 RUNBOOK 한정**으로 문서화한다.

## 5. 품질 게이트와의 관계

| 단계 | 도구·방법 (이 저장소 기준) |
|------|---------------------------|
| CSS | W3C CSS Validator + 팀 규약 |
| JS 정적 | 체크리스트 + strict + (선택) JSLint·IDE |
| JS 런타임 유효성 | 표준 폼 API + 스펙 |
| 기능 | 체크리스트 + (선택) 외부 E2E |

총괄: [QUALITY_SCORE.md](./QUALITY_SCORE.md)
