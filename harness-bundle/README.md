# harness-bundle — 퍼블리싱 하네스 번들

GitHub에서 저장소를 열 때 보이는 요약은 저장소 루트 [`README.md`](../README.md)이고, **이 파일은 `harness-bundle/` 안의 구조·지침 표를 상세히** 적어 둔 문서입니다.

웹 에이전시 **퍼블리싱팀**이 쓰는 **지침·디렉터리 계약·문서·자동화**의 루트입니다. 앱 런타임보다 **정적·준정적 HTML/CSS/JS**, 컴포넌트, 디자인 토큰 정합에 초점을 둡니다.

저장소 전체 맵은 루트 [`AGENTS.md`](../AGENTS.md)를 보고, **기계가 읽는 단일 디렉터리 계약**은 이 폴더의 [`harness.layout.json`](./harness.layout.json)입니다.

---

## 이 폴더 안의 구조 (요약)

| 경로 | 역할 |
|------|------|
| [`ARCHITECTURE.md`](./ARCHITECTURE.md) | 디렉터리·산출 트리·역할표 (사람용 아키텍처 맵) |
| [`harness.layout.json`](./harness.layout.json) | **디렉터리·산출물 계약(JSON)** — 스크립트·에이전트 입력의 단일 소스 |
| [`scripts/`](./scripts/) | 레이아웃 생성·검증 PowerShell (`Ensure-*`, `Verify-*`) |
| [`projects/`](./projects/) | 클라이언트별 슬러그 폴더 (`resources/`, `dist/`, `specs/` 등) — *필요 시 스크립트로 생성* |
| [`shared/`](./shared/) | 팀 공통 자산 (`tokens/`, `icons/`, `mixins/`) — *필요 시 스크립트로 생성* |
| [`docs/`](./docs/) | 팀 합의 문서·품질 기준·운영 지침 |

`projects/`·`shared/`는 아직 없을 수 있습니다. 새 작업 시작 시 [`docs/DELIVERABLES.md`](./docs/DELIVERABLES.md)의 `Ensure-HarnessLayout.ps1`로 뼈대를 맞춥니다.

---

## `harness.layout.json` 계약 (필드별)

| 필드 | 의미 |
|------|------|
| `roots.projects` / `roots.shared` | 번들 기준 상대 경로 (`projects`, `shared`) |
| `shared_subdirs` | 공유 폴더 하위 이름 (`tokens`, `icons`, `mixins`) |
| `project_template.relative_path` | `projects/{client_slug}` 형태 |
| `project_template.client_slug_pattern` | 슬러그 정규식 (`^[a-z0-9][a-z0-9-]*$`) |
| `project_template.directories` | 프로젝트별 생성·검증 대상 디렉터리 목록 |
| `deliverables` | 반출 유형별 포함 경로 glob·품질 게이트 문서 링크 |
| `styleguide` | 스타일 원칙 문서·구현 규약·Figma SoT 여부 |
| `automation` | `Ensure-HarnessLayout.ps1`, `Verify-HarnessLayout.ps1` 경로 |

폴더 규칙을 바꿀 때는 **`harness.layout.json` → `ARCHITECTURE.md` → 관련 `docs/*.md`** 를 같은 변경 단위에서 맞춥니다.

---

## 지침별 문서 가이드 (`docs/`)

아래는 **목적·적용 시점** 기준 정리입니다. 전체 목차는 루트 [`AGENTS.md`](../AGENTS.md) 표와 동일 계열입니다.

### 표준·품질 게이트 (비협상 기본값)

| 문서 | 다루는 내용 | 언제 보나 |
|------|-------------|-----------|
| [`WEB_STANDARDS.md`](./docs/WEB_STANDARDS.md) | 웹 표준·마크업·**W3C 마크업 Validator 오류 0** 정책 | 마크업 작성·검수 전 |
| [`ACCESSIBILITY_KWCAG22.md`](./docs/ACCESSIBILITY_KWCAG22.md) | **KWCAG 2.2** / WCAG 2.2 AA 수준 실무 체크리스트 | 컴포넌트·페이지 구현·검수 |
| [`LIGHTHOUSE.md`](./docs/LIGHTHOUSE.md) | Performance·A11y·Best Practices·SEO **각 90+** 목표·측정 조건 | 배포 전·대표 URL 측정 시 |
| [`QUALITY_SCORE.md`](./docs/QUALITY_SCORE.md) | 위 게이트 **총괄 표**·예외 기록 원칙 | 반출 전 한 번에 점검할 때 |
| [`VERIFICATION_JS_CSS.md`](./docs/VERIFICATION_JS_CSS.md) | **W3C CSS 오류 0**, JS strict·체크리스트·런타임·기능 검토 (**Node/npm 의무 없음**) | CSS·JS 추가·수정 후 |
| [`INTERACTIONS_AND_MOTION.md`](./docs/INTERACTIONS_AND_MOTION.md) | 인터랙션·모션 (**요청·스펙 기반만**), `prefers-reduced-motion`, 브라우저 성능·용량·서버 통합 | 애니메이션·전환·마이크로 인터랙션 추가 시 |

### 디자인·프런트 규약

| 문서 | 다루는 내용 | 언제 보나 |
|------|-------------|-----------|
| [`STYLEGUIDE.md`](./docs/STYLEGUIDE.md) | 스타일가이드 **원칙** (Figma 연동) · **`html` 10px·`rem`** | 토큰·비주얼 기준 잡을 때 |
| [`FRONTEND.md`](./docs/FRONTEND.md) | 퍼블 규약·**클래스 네이밍(케밥케이스, BEM 금지)** | 마크업·CSS 클래스 작명 시 |
| [`FIGMA_MCP.md`](./docs/FIGMA_MCP.md) | Figma MCP·시안 추출·코드와의 싱크·하이픈 클래스 규칙 | Figma가 소스 오브 트루스일 때 |
| [`DESIGN.md`](./docs/DESIGN.md) | 설계·UI 원칙 | 구조·패턴 수준 합의 시 |

### 산출물·구조·에이전트 범위

| 문서 | 다루는 내용 | 언제 보나 |
|------|-------------|-----------|
| [`DELIVERABLES.md`](./docs/DELIVERABLES.md) | **산출 범위**, 경로, **Ensure/Verify 스크립트 명령**, 반출 체크리스트 | 새 프로젝트·폴더·반출 직전 |
| [`AGENT_RULE_SCOPE.md`](./docs/AGENT_RULE_SCOPE.md) | **공통 `docs/` vs `projects/<slug>/`** — 에이전트가 어디를 기본 수정할지 | 프로젝트 전용 작업 시 |
| [`PROMPT_GUIDE.md`](./docs/PROMPT_GUIDE.md) | **프롬프트·과업 위임** — 요청에 넣을 맥락·경로·품질·템플릿 | Cursor·에이전트에 일을 맡길 때 |
| [`WORKTREE.md`](./docs/WORKTREE.md) | Git worktree·별도 폴더에서 **검증 URL·포트 분리** | 동시에 여러 브랜치 작업할 때 |

### 운영·계획·참고

| 문서 | 다루는 내용 |
|------|-------------|
| [`PLANS.md`](./docs/PLANS.md) | 실행 계획 규율 |
| [`PRODUCT_SENSE.md`](./docs/PRODUCT_SENSE.md) | 우선순위·클라이언트 합의 |
| [`RELIABILITY.md`](./docs/RELIABILITY.md) | 배포·환경별 확인 |
| [`SECURITY.md`](./docs/SECURITY.md) | 자산·비밀·도메인 |

### 색인·하위 폴더

| 경로 | 용도 |
|------|------|
| [`docs/design-docs/`](./docs/design-docs/index.md) | 설계 문서 색인 |
| [`docs/product-specs/`](./docs/product-specs/index.md) | 페이지·컴포넌트 스펙 색인 |
| [`docs/exec-plans/`](./docs/exec-plans/tech-debt-tracker.md) | 실행 계획·기술 부채 |
| [`docs/references/`](./docs/references/index.md) | 외부 공식 링크 모음 |
| [`docs/generated/`](./docs/generated/README.md) | 자동 생성물 안내 |

---

## 스크립트 (저장소 **루트**에서 실행)

| 목적 | 명령 |
|------|------|
| 번들 내 루트·공유 폴더 생성 | `powershell -ExecutionPolicy Bypass -File harness-bundle/scripts/Ensure-HarnessLayout.ps1` |
| 클라이언트 프로젝트 뼈대 | `powershell -ExecutionPolicy Bypass -File harness-bundle/scripts/Ensure-HarnessLayout.ps1 -Client "client-slug"` |
| 구조 검증 (실패 시 exit 1) | `powershell -ExecutionPolicy Bypass -File harness-bundle/scripts/Verify-HarnessLayout.ps1` |
| 특정 프로젝트까지 검증 | `... Verify-HarnessLayout.ps1 -Client "client-slug"` |

`client-slug`는 `harness.layout.json`의 `client_slug_pattern`을 따릅니다.

---

## 빠른 시작 (에이전트·사람 공통)

1. 루트 [`AGENTS.md`](../AGENTS.md)와 [`ARCHITECTURE.md`](./ARCHITECTURE.md)로 범위를 잡는다.
2. 구조가 비어 있으면 `Ensure-HarnessLayout.ps1`로 맞춘다.
3. 마크업·스타일·접근성·성능은 **QUALITY_SCORE → 각 세부 문서** 순으로 게이트를 통과시킨다.
4. 클라이언트 전용 내용은 `projects/<slug>/specs/` 등 **프로젝트 트리 안**에만 둔다 ([`AGENT_RULE_SCOPE.md`](./docs/AGENT_RULE_SCOPE.md)).

자세한 품질 축 요약은 [`ARCHITECTURE.md`의 “품질 축”](./ARCHITECTURE.md)을 참고하세요.
