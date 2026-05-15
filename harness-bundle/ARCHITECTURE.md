# 아키텍처 맵 (퍼블리싱 하네스)

## 팀 맥락

웹 에이전시 **퍼블리싱팀**이 유지하는 디렉터리·자산·문서의 집합이다. 앱 런타임보다 **정적·준정적 HTML/CSS/JS**, 컴포넌트 단위 모듈, 디자인 토큰 정합에 무게를 둔다.

## 디렉터리 계약 (명시)

**기계가 읽는 단일 소스**는 **`harness-bundle/harness.layout.json`** 이다. 사람용 보충은 [docs/DELIVERABLES.md](./docs/DELIVERABLES.md), 스타일 원칙은 [docs/STYLEGUIDE.md](./docs/STYLEGUIDE.md).

**Cursor·에이전트 진입점**은 저장소(워크스페이스) 루트의 **`AGENTS.md`**와 **`.cursor/rules/`** 이다. 본 문서와 계약 JSON·산출 트리는 **`harness-bundle/`** 아래에 둔다.

### 저장소 최상위 (권장 트리)

```text
<저장소 루트>/
├── AGENTS.md                       ← 목차·진입 (루트에 둠)
├── .cursor/rules/                  ← Cursor 규칙 (루트에 둠)
└── harness-bundle/                 ← 지침·계약·퍼블 산출 루트
    ├── ARCHITECTURE.md             ← 이 파일
    ├── harness.layout.json         ← 디렉터리·산출물 메타 (자동화 입력)
    ├── scripts/
    │   ├── Ensure-HarnessLayout.ps1
    │   └── Verify-HarnessLayout.ps1
    ├── projects/                   ← 클라이언트·프로젝트별
    │   └── <client-slug>/
    │       ├── resources/
    │       │   ├── html/
    │       │   │   └── partials/
    │       │   ├── css/
    │       │   │   └── components/
    │       │   ├── js/
    │       │   │   └── modules/
    │       │   └── images/
    │       ├── dist/
    │       └── specs/
    ├── shared/                     ← 팀 공통 (tokens / icons / mixins)
    │   ├── tokens/
    │   ├── icons/
    │   └── mixins/
    └── docs/                       ← 하네스 문서 (FIGMA MCP·복사 블록은 [FIGMA_MCP.md](./docs/FIGMA_MCP.md) 부록)
```

`project_template.directories` 를 바꾸면 **JSON을 먼저 수정**하고, 위 트리 설명·스크립트·[DELIVERABLES.md](./docs/DELIVERABLES.md)를 함께 맞춘다.

## 역할 표

| 역할 | 경로(기본) | 설명 |
|------|------------|------|
| 클라이언트/프로젝트 | `harness-bundle/projects/<client>/` | 소스·dist·specs ([DELIVERABLES.md](./docs/DELIVERABLES.md)) |
| 공유 자산 | `harness-bundle/shared/` | 토큰·아이콘·믹스인 |
| 문서·계약 | `harness-bundle/docs/`, `harness-bundle/harness.layout.json` | 팀 합의·기계 입력 |
| 에이전트 맵 | 저장소 루트 `AGENTS.md` | 사람·도구 진입 |

**동시 작업**: Git을 쓰면 `git worktree`로 브랜치별로 **별도 디렉터리**를 두고, 각각에서 미리보기·검증한다. 절차는 [WORKTREE.md](./docs/WORKTREE.md).

**자동화**: 폴더 생성·검증은 [docs/DELIVERABLES.md](./docs/DELIVERABLES.md) 의 PowerShell 스크립트.

구조를 바꿀 때는 **`harness.layout.json`** → 이 파일 → `docs/WEB_STANDARDS.md`, `docs/FRONTEND.md` 순으로 갱신한다.

## 품질 축 (요약)

- [WEB_STANDARDS.md](./docs/WEB_STANDARDS.md) — 마크업·**W3C Validator error zero**
- [ACCESSIBILITY_KWCAG22.md](./docs/ACCESSIBILITY_KWCAG22.md) — **KWCAG 2.2** 위반 없음
- [LIGHTHOUSE.md](./docs/LIGHTHOUSE.md) — 카테고리별 **90점 이상** 목표
- [FIGMA_MCP.md](./docs/FIGMA_MCP.md) — 디자인·구현 싱크
- [INTERACTIONS_AND_MOTION.md](./docs/INTERACTIONS_AND_MOTION.md) — 인터랙션·모션(요청 기반)·성능
- [STYLEGUIDE.md](./docs/STYLEGUIDE.md) — 스타일가이드 **원칙**
- [DELIVERABLES.md](./docs/DELIVERABLES.md) — **산출물·경로·자동화**
- [VERIFICATION_JS_CSS.md](./docs/VERIFICATION_JS_CSS.md) — CSS(W3C)·JS 품질·유효성·기능 (**Node/npm 없음**)
- [WORKTREE.md](./docs/WORKTREE.md) — 여러 줄기에서 **미리보기·검증 URL 분리**

## 변경 시

폴더 convention을 바꾸면 **`harness.layout.json`** 과 이 맵과 관련 `docs/*.md`를 **같은 변경 단위**에서 맞춘다.
