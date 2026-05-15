# 품질 게이트 (퍼블리싱)

## 총괄 표

| 영역 | 게이트 | 상세 문서 |
|------|--------|-----------|
| 웹 표준 | W3C Validator **Errors 0** | [WEB_STANDARDS.md](./WEB_STANDARDS.md) |
| 접근성 | **KWCAG 2.2** 위반 없음(실무상 WCAG 2.2 AA 병행) | [ACCESSIBILITY_KWCAG22.md](./ACCESSIBILITY_KWCAG22.md) |
| Lighthouse | 각 카테고리 **≥ 90** (계약 환경 명시) | [LIGHTHOUSE.md](./LIGHTHOUSE.md) |
| UI 정합 | Figma(또는 대체 스펙)와 **수치·컴포넌트 일치** | [FIGMA_MCP.md](./FIGMA_MCP.md) |
| 일관성 | 팀 네이밍·폴더·토큰 규칙 준수 | [FRONTEND.md](./FRONTEND.md) |
| CSS | W3C CSS Validator **Error 0**(정책은 [WEB_STANDARDS.md](./WEB_STANDARDS.md)) | [VERIFICATION_JS_CSS.md](./VERIFICATION_JS_CSS.md) |
| JS 품질·정적 검토 | strict·체크리스트·(선택) JSLint·IDE; **이 repo에 Node/ESLint 의무 없음** | [VERIFICATION_JS_CSS.md](./VERIFICATION_JS_CSS.md) |
| JS 런타임 유효성 | 폼/API 경계 검증·접근 가능한 오류 처리 | [VERIFICATION_JS_CSS.md](./VERIFICATION_JS_CSS.md) |
| 기능 검토 | 주요 경로·키보드·예외 상태(·선택 E2E) | [VERIFICATION_JS_CSS.md](./VERIFICATION_JS_CSS.md) |
| 인터랙션·모션 | 스펙·요청 범위 안만; 저비용 모션· reduced-motion · 성능 목표와 양립 | [INTERACTIONS_AND_MOTION.md](./INTERACTIONS_AND_MOTION.md) |
| 산출 구조 | `harness.layout.json` + `Verify-HarnessLayout.ps1` 통과(또는 동등 생성) | [DELIVERABLES.md](./DELIVERABLES.md) |

## 원칙

- 위 게이트는 **협상 기본값**이다. 클라이언트가 더 빡센 기준이면 `docs/product-specs/`에 옮긴다.
- 일시 예외는 **범위·기한·재검증 방법**을 남긴다.
- `Warning` 허용 목록이 있으면 이 파일에 한 줄로 적고 링크한다.

## 자동화 (선택)

이 저장소에는 **npm 스크립트를 두지 않는다.** W3C 마크업·CSS 검사기, Lighthouse, 접근성 도구, (별도 파이프라인의) E2E 등은 팀 RUNBOOK에만 적는다.

**레이아웃**: `harness-bundle/scripts/Verify-HarnessLayout.ps1`(및 `-Client`)는 **PowerShell만** 사용. [DELIVERABLES.md](./DELIVERABLES.md).

**Worktree**: 검증 입력(URL·파일)은 **해당 worktree에서 서빙되는 대상**으로 한정한다. [WORKTREE.md](./WORKTREE.md).
