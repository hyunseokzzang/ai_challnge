# 에이전트 규칙 범위 — 공통 vs 프로젝트

하네스에는 **팀 공통 기준**과 **프로젝트 한정 지침**이 함께 있다. Cursor·에이전트는 아래 범위를 구분해, **공통 문서를 프로젝트 작업으로 덮어쓰지 않도록** 한다.

## 무엇이 “공통”인가

다음은 **하네스 전체 계약**이다. 변경은 “표준을 바꾼다”는 의미이므로, **사람/팀 합의·명시적 요청** 없이 에이전트가 자동으로 고치지 않는다.

| 구분 | 경로(예) |
|------|-----------|
| Cursor 루트 규칙 | 저장소 루트 `.cursor/rules/*.mdc` (`alwaysApply: true` 포함) |
| 진입·문서 맵 | 저장소 루트 `AGENTS.md`, `harness-bundle/ARCHITECTURE.md`, `harness-bundle/harness.layout.json` |
| 팀 표준 문서 | `harness-bundle/docs/*.md` (WEB_STANDARDS, FIGMA_MCP, FRONTEND 등) |
| 공유 자산 | `harness-bundle/shared/` |

## 무엇이 “프로젝트 한정”인가

특정 클라이언트·납품에만 해당하는 내용은 **해당 프로젝트 트리 안**에 둔다.

| 구분 | 경로(관례) |
|------|------------|
| 퍼블 소스 | `harness-bundle/projects/<client-slug>/resources/**` |
| 스펙·링크·캡처 | `harness-bundle/projects/<client-slug>/specs/**` (Figma URL, node ID, redlines, 에이전트 브리프) |
| 프로젝트 전용 Cursor 규칙 (선택) | `harness-bundle/projects/<client-slug>/.cursor/rules/*.mdc` |

프로젝트 전용 `.mdc`를 쓸 때는 **적용 범위를 해당 폴더로 제한**한다. 예시(새 파일 작성 시):

```yaml
---
description: acme 전용 — 브랜드·Figma 링크·예외만 기술
globs: harness-bundle/projects/acme-corp/**
alwaysApply: false
---
```

클라이언트 슬러그는 `harness.layout.json`의 `client_slug_pattern`에 맞출 것.

## 에이전트 행동 (기준)

1. **프로젝트만 지시받은 작업**  
   - 변경의 기본 위치는 `harness-bundle/projects/<client-slug>/` 아래다.  
   - **`harness-bundle/docs/`**·저장소 루트 **`.cursor/rules/harness-engineering.mdc`**·루트 **`AGENTS.md` 본문**은 “이번 요청만으로는 수정하지 않는다.”  
   - 예외: 사용자가 **명시적으로** “하네스 공통에 반영”, “`harness-bundle/docs/…` 문서 갱신”, “팀 규칙 수정” 등을 요청한 경우에만 공통 파일을 연다.
2. **프로젝트 전용 내용의 보관**  
   - Figma 파일/프레임 URL, node ID, 브랜드 예외, 해당 건만의 컴포넌트 명명은 `specs/`(예: `figma-frame.md`, `agent-brief.md`)에 둔다. [FIGMA_MCP.md](./FIGMA_MCP.md)의 시안 추출 절차와 함께 쓴다.
3. **공통 지침을 바꿔야 할 때**  
   - 먼저 합의·티켓에 “표준 변경”임을 표시하고, 해당 `harness-bundle/docs/*.md`를 수정한다. [AGENTS.md](../../AGENTS.md)에는 **새 문서가 생기면 링크만** 추가하는 것이 원칙이다.

## 요약

- **공통 = 팀 계약** → 프로젝트 채팅 한 줄로 덮어쓰지 않는다.  
- **프로젝트 = `harness-bundle/projects/<slug>/`** → 그 안의 스펙·소스·(선택) 로컬 `.mdc`에만 클라이언트 전용 지침을 둔다.
