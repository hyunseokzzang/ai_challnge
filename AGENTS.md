# 에이전트 안내 (하네스 엔지니어링 맵)

웹 에이전시 **퍼블리싱팀**의 하네스입니다. 마크업·스타일·접근성·성능·디자인 정합을 **한 저장소 안에서 기록하고 기계적으로 맞추는 것**이 목표입니다.  
이 파일은 [OpenAI 하네스 엔지니어링](https://openai.com/ko-KR/index/harness-engineering/) 권장대로 **목차(맵)** 역할만 합니다.

## 저장소 구조 (이 레포)

- **이 파일(`AGENTS.md`)**과 **`.cursor/rules/`**는 **저장소(워크스페이스) 루트**에 둔다. Cursor가 바로 읽을 수 있게 한다.
- **지침·계약·자동화·산출 루트**는 **`harness-bundle/`** 안에 둔다. (`docs/`, `harness.layout.json`, `projects/`, `shared/`, `scripts/` 등)
- 다른 앱(예: 전자정부)과 합칠 때는 이 레포가 그 앱의 하위 폴더가 되어도, **에이전트 진입점은 앱 루트의 `AGENTS.md`·`.cursor/rules`**에 두는 것이 일반적이다(이 레포를 통째로 복사해 쓸 때는 현재와 동일).

## Cursor에서의 사용

- **먼저** 이 파일과 [`harness-bundle/ARCHITECTURE.md`](./harness-bundle/ARCHITECTURE.md)로 범위를 잡습니다.
- **에이전트에게 지시할 요청 문장**을 쓸 때는 [`harness-bundle/docs/PROMPT_GUIDE.md`](./harness-bundle/docs/PROMPT_GUIDE.md)의 체크리스트·템플릿을 참고합니다.
- 작업에 필요한 문서만 **선택적으로** 연다.
- Slack·메신저·구두 합의만 있는 내용은 **여기에 옮긴 뒤** 구현한다.

## 문서 목차

| 경로 | 용도 |
|------|------|
| [harness-bundle/ARCHITECTURE.md](./harness-bundle/ARCHITECTURE.md) | 프로젝트 디렉터리·산출물 트리·`harness.layout.json` |
| [harness-bundle/harness.layout.json](./harness-bundle/harness.layout.json) | **디렉터리·산출물 계약(JSON)** — 스크립트·에이전트 입력 |
| [harness-bundle/docs/DELIVERABLES.md](./harness-bundle/docs/DELIVERABLES.md) | 산출물 범위·반출 체크·**레이아웃 자동화** |
| [harness-bundle/docs/STYLEGUIDE.md](./harness-bundle/docs/STYLEGUIDE.md) | 스타일가이드 **원칙**(Figma 연동) · `html` **10px** · **`rem`** 우선 |
| [harness-bundle/docs/WEB_STANDARDS.md](./harness-bundle/docs/WEB_STANDARDS.md) | 웹 표준·마크업·W3C 검증 |
| [harness-bundle/docs/ACCESSIBILITY_KWCAG22.md](./harness-bundle/docs/ACCESSIBILITY_KWCAG22.md) | **KWCAG 2.2** / WCAG 2.2 기준 접근성 |
| [harness-bundle/docs/LIGHTHOUSE.md](./harness-bundle/docs/LIGHTHOUSE.md) | Lighthouse 90+ 목표·측정 방법 |
| [harness-bundle/docs/FIGMA_MCP.md](./harness-bundle/docs/FIGMA_MCP.md) | Figma MCP·시안 추출·반응형 초안 구성 절차(`구조→MCP→산출`)·하이픈 클래스 |
| [harness-bundle/docs/AGENT_RULE_SCOPE.md](./harness-bundle/docs/AGENT_RULE_SCOPE.md) | **공통 vs 프로젝트** 규칙 범위(공통 문서 자동 수정 금지 기준) |
| [harness-bundle/docs/PROMPT_GUIDE.md](./harness-bundle/docs/PROMPT_GUIDE.md) | **프롬프트·과업 위임** — Cursor·에이전트 요청 작성 가이드 |
| [harness-bundle/docs/DESIGN.md](./harness-bundle/docs/DESIGN.md) | 설계·UI 원칙 |
| [harness-bundle/docs/FRONTEND.md](./harness-bundle/docs/FRONTEND.md) | 퍼블 규약·네이밍 |
| [harness-bundle/docs/QUALITY_SCORE.md](./harness-bundle/docs/QUALITY_SCORE.md) | 품질 게이트 총괄 |
| [harness-bundle/docs/VERIFICATION_JS_CSS.md](./harness-bundle/docs/VERIFICATION_JS_CSS.md) | W3C CSS·JS 검토·유효성·기능 (**Node/npm 없음**) |
| [harness-bundle/docs/INTERACTIONS_AND_MOTION.md](./harness-bundle/docs/INTERACTIONS_AND_MOTION.md) | 인터랙션·모션(요청 기반)·접근성·브라우저·용량·서버 통합 |
| [harness-bundle/docs/PLANS.md](./harness-bundle/docs/PLANS.md) | 실행 계획 규율 |
| [harness-bundle/docs/PRODUCT_SENSE.md](./harness-bundle/docs/PRODUCT_SENSE.md) | 우선순위·클라이언트 합의 |
| [harness-bundle/docs/WORKTREE.md](./harness-bundle/docs/WORKTREE.md) | **Git worktree**(또는 폴더 분리)에서 작업·검증 |
| [harness-bundle/docs/RELIABILITY.md](./harness-bundle/docs/RELIABILITY.md) | 배포·환경별 확인 |
| [harness-bundle/docs/SECURITY.md](./harness-bundle/docs/SECURITY.md) | 자산·비밀·도메인 |
| [harness-bundle/docs/design-docs/](./harness-bundle/docs/design-docs/index.md) | 설계 문서 색인 |
| [harness-bundle/docs/product-specs/](./harness-bundle/docs/product-specs/index.md) | 페이지·컴포넌트 스펙 색인 |
| [harness-bundle/docs/exec-plans/](./harness-bundle/docs/exec-plans/tech-debt-tracker.md) | 실행 계획·기술 부채 |
| [harness-bundle/docs/references/](./harness-bundle/docs/references/index.md) | 외부 공식 링크 모음 |
| [harness-bundle/docs/generated/](./harness-bundle/docs/generated/README.md) | 자동 생성물 |

## 운영 원칙 (요약)

1. **새 프로젝트·폴더 작업** 시 **`harness-bundle/harness.layout.json`** 과 [DELIVERABLES.md](./harness-bundle/docs/DELIVERABLES.md)를 보고 `harness-bundle/scripts/Ensure-HarnessLayout.ps1`로 구조를 맞추거나 동일 경로를 생성한다. 명령은 **저장소 루트**에서 실행한다.
2. **표준·접근성·성능 목표는 협상 대상이 아니다.** 세부는 위 문서에 있고, 변경 시 문서를 먼저 고친다.
3. **Figma가 UI 소스 오브 트루스**일 때는 [FIGMA_MCP.md](./harness-bundle/docs/FIGMA_MCP.md), 스타일 원칙은 [STYLEGUIDE.md](./harness-bundle/docs/STYLEGUIDE.md)를 따른다.
4. **동시에 여러 줄기**를 쓸 때는 [WORKTREE.md](./harness-bundle/docs/WORKTREE.md)에 따라 디렉터리·포트·검증 URL을 분리한다.
5. 큰 작업은 `harness-bundle/docs/exec-plans/`에 남긴다.
6. “큰 AGENTS.md 하나”로 뭉치지 않는다 — 세부는 `harness-bundle/docs/`에 분산한다.

## [AGENTS.md](https://agents.md/) 호환

에이전트 도구가 `AGENTS.md`를 읽으면 이 파일이 진입점이다.
