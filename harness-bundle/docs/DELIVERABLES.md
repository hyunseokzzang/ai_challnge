# 산출물 (Deliverables)

클라이언트·내부 납품에 포함되는 **퍼블 산출물**의 범위, 위치, 검증을 정한다. **디렉터리 계약의 기계적 단일 소스**는 **`harness-bundle/harness.layout.json`** 이다.

## 자동화

| 동작 | 명령 (**저장소 루트**에서 실행) |
|------|------------------------|
| 번들 내 루트·공유 폴더 생성 | `powershell -ExecutionPolicy Bypass -File harness-bundle/scripts/Ensure-HarnessLayout.ps1` |
| 클라이언트 프로젝트 뼈대 생성 | `powershell -ExecutionPolicy Bypass -File harness-bundle/scripts/Ensure-HarnessLayout.ps1 -Client "acme-corp"` |
| 구조 검증 (실패 시 exit 1) | `powershell -ExecutionPolicy Bypass -File harness-bundle/scripts/Verify-HarnessLayout.ps1` |
| 특정 프로젝트까지 검증 | `... harness-bundle/scripts/Verify-HarnessLayout.ps1 -Client "acme-corp"` |

에이전트(Cursor 등)는 새 프로젝트를 열 때 **먼저 `harness-bundle/harness.layout.json`을 읽고**, 위 스크립트를 실행하거나 동일 경로를 생성한다.

## 디렉터리와 산출물 (요약)

전체 트리는 [../ARCHITECTURE.md](../ARCHITECTURE.md)와 **`harness.layout.json`** 의 `project_template.directories`를 본다.

| 구분 | 위치(관례) | 설명 |
|------|------------|------|
| 작업 소스 | `projects/<슬러그>/resources/` | `html`, `css`, `js`, `images` 및 하위 partials·components 등 |
| 반출 빌드 | `projects/<슬러그>/dist/` | 검증·전달 대상 정적 파일 |
| 스펙·캡처 | `projects/<슬러그>/specs/` | Figma 링크·node ID, 검수 스크린샷, 클라이언트 메모, (선택) `agent-brief.md` 등 프로젝트 전용 에이전트 지침 — 공통은 [AGENT_RULE_SCOPE.md](./AGENT_RULE_SCOPE.md) |
| 공유 자산 | `harness-bundle/shared/` (`tokens/`, `icons/`, `mixins/`) | 팀 공통 (조정 가능) |

`harness.layout.json` 의 `deliverables` 블록에 **산출물 유형별** 포함 경로·품질 게이트 문서 링크가 요약되어 있다.

## 반출 체크리스트 (기본)

1. `harness.layout.json` 및 [STYLEGUIDE.md](./STYLEGUIDE.md)와 충돌 없는 구조·네이밍.
2. [QUALITY_SCORE.md](./QUALITY_SCORE.md) 게이트 통과(또는 문서화된 예외).
3. `dist/`(또는 계약된 산출 경로)에 **실제 전달 파일**이 모두 있는지 확인.
4. [FIGMA_MCP.md](./FIGMA_MCP.md) 기준 UI 스펙과의 정합(해당 시).

## 변경 절차

- 폴더 규칙을 바꾸면 **`harness.layout.json` → `ARCHITECTURE.md` → 이 파일** 순으로 맞춘다.
- `src/` 등 이전 구조에서 옮긴 경우 경로 참조(링크·빌드 설정)를 함께 갱신한다.
- 스크립트 동작을 바꾸면 `automation` 필드와 본 문서 표를 함께 고친다.
