# 프롬프트 지침 가이드 (Cursor·에이전트)

이 문서는 **이 하네스 레포에서 사람이 에이전트(Cursor 등)에게 일을 맡길 때** 요청을 어떻게 쓰면 일관되고 재작업이 적은지 정리한다.  
에이전트 쪽 진입·품질 기준은 루트 [`AGENTS.md`](../../AGENTS.md)와 [`.cursor/rules/`](../../.cursor/rules/)를 우선한다.

## 과업 시작 전 (공통)

1. **범위** — [AGENT_RULE_SCOPE.md](./AGENT_RULE_SCOPE.md): 이번 요청이 **공통(`harness-bundle/docs/`)** 인지 **특정 클라이언트(`harness-bundle/projects/<slug>/`)** 인지 명시한다.
2. **구조** — [ARCHITECTURE.md](../ARCHITECTURE.md), [`harness.layout.json`](../harness.layout.json): 수정·생성 경로가 계약과 맞는지 확인한다. 새 프로젝트면 [DELIVERABLES.md](./DELIVERABLES.md)의 `Ensure-HarnessLayout.ps1` 사용 여부를 프롬프트에 적는다.
3. **품질** — [QUALITY_SCORE.md](./QUALITY_SCORE.md): 마크업·CSS·접근성·성능·(해당 시) Figma 정합 중 **이번 과업에 해당하는 게이트**를 한 줄이라도 요청에 넣는다.

## 프롬프트에 넣으면 좋은 것

| 항목 | 설명 |
|------|------|
| **클라이언트 슬러그** | `harness.layout.json`의 `client_slug_pattern`에 맞는 이름. 예: `acme-corp`. |
| **파일·폴더 경로** | `harness-bundle/projects/<slug>/resources/...` 처럼 **번들 기준 상대 경로**로 구체적으로. |
| **한 줄 목표** | “무엇이 바뀌면 끝인지” (예: 헤더 마크업만, `dist` 빌드 제외 등). |
| **시안·스펙** | Figma가 소스면 파일 URL·노드 ID·프레임 이름. [FIGMA_MCP.md](./FIGMA_MCP.md) 절차 참고. |
| **금지·유지** | “공통 문서는 건드리지 말 것”, “BEM 금지·케밥케이스만”([FRONTEND.md](./FRONTEND.md)) 등 팀이 자주 반복하는 제약. |
| **인터랙션·모션** | **명시 요청·스펙이 있을 때만** 추가·변경. 적용 시 [INTERACTIONS_AND_MOTION.md](./INTERACTIONS_AND_MOTION.md): `prefers-reduced-motion`, transform/opacity 우선, 무거운 라이브러리·임의 전역 효과 금지를 요청에 적는다. |

## 프롬프트에 넣지 말아야 할 것 (또는 조심할 것)

- **막연한 모션 지시** — “인터랙션 넣어줘”만 있고 대상·트리거·스펙이 없으면 [INTERACTIONS_AND_MOTION.md](./INTERACTIONS_AND_MOTION.md)에 맞지 않는다. 요청 없이 화면 전체 애니메이션을 추가하지 말 것을 명시한다.
- **슬랙·구두 합의만** — 합의 내용이 레포에 없으면, 먼저 `specs/` 또는 해당 `docs/`에 옮기라고 요청하는 편이 안전하다([AGENTS.md](../../AGENTS.md) 운영 원칙).
- **공통 표준 변경** — `harness-bundle/docs/*`·루트 규칙 변경은 **“하네스 공통 갱신”** 등 **명시적 요청**이 있을 때만 에이전트가 건드리도록 한다([AGENT_RULE_SCOPE.md](./AGENT_RULE_SCOPE.md)).

## 상황별 짧은 템플릿

### 클라이언트 퍼블만 수정 (가장 흔함)

```text
클라이언트: <slug>
수정 범위: harness-bundle/projects/<slug>/resources/ 아래만 (공통 docs/는 변경 금지)

목표:
- (예) resources/html/... 헤더 반응형 마크업·스타일

참고:
- Figma: <URL> 노드 <id> (또는 specs/ 내 문서 경로). **폭별 프레임이 있으면** 노드 ID를 폭마다 적고 `FIGMA_MCP.md` 모드 A. **없으면** 모드 B — 마크업·콘텐츠 구조와 대표 노드(있으면)만 명시.

품질:
- FRONTEND.md 클래스 규약, WEB_STANDARDS / ACCESSIBILITY_KWCAG22 / 필요 시 Lighthouse 요약만 맞출 것.
```

### 하네스 공통·문서·구조 변경 (명시적일 때만)

```text
이번 요청은 하네스 공통 갱신입니다.

목표:
- (예) DELIVERABLES.md에 반출 경로 한 줄 추가

함께 맞출 파일:
- harness.layout.json → ARCHITECTURE.md → 관련 docs/*.md (같은 변경 단위)
```

### Figma MCP로 반응형 작업 초안 (에이전트 요청용)

과업을 **초안(스펙 + 골격)** 으로 한정할 때 사용한다. 절차·템플릿은 [FIGMA_MCP.md](./FIGMA_MCP.md) 「반응형 작업 초안 구성 절차」·부록 「반응형 초안 패키지 템플릿」이다.

```text
클라이언트: <slug>
과업: Figma MCP로 반응형 작업 초안 구성 (구현 완성이 아니어도 됨)

FIGMA_MCP.md 순서 준수:
1. ARCHITECTURE / harness.layout.json 로 projects/<slug>/ 경로 확정
2. specs/ 에 초안 모드 A 또는 B 명시 + 매핑 표 + 반응형 초안 패키지 템플릿
3. 모드 A: 브레이크포인트별 노드마다 MCP. 모드 B: 대표 노드 MCP(또는 스펙) + 마크업·콘텐츠 절 채움 — 스케일만 조정 금지
4. resources/html·css 에 초안 (모드 B는 유동·구조 우선)

Figma: <URL> 폭별 노드 ID <…>
공통 docs/ 변경 금지(명시 없으면).
```

### 새 클라이언트 뼈대

```text
harness.layout.json과 DELIVERABLES.md에 따라
Ensure-HarnessLayout.ps1 -Client "<slug>" 로 프로젝트 뼈대를 맞추고,
Verify-HarnessLayout.ps1 -Client "<slug>" 통과를 확인해 주세요.
저장소 루트에서 실행합니다.
```

## 에이전트에게 기대하는 응답 습관 (참고)

- 변경한 **경로 목록**과 **품질 게이트 중 실제로 확인한 것**을 짧게 남긴다.
- Figma MCP 없이 수치를 추측하지 않는다([FIGMA_MCP.md](./FIGMA_MCP.md)).

## 관련 문서

| 문서 | 용도 |
|------|------|
| [AGENT_RULE_SCOPE.md](./AGENT_RULE_SCOPE.md) | 공통 vs 프로젝트 수정 범위 |
| [DELIVERABLES.md](./DELIVERABLES.md) | 산출 경로·Ensure/Verify 명령 |
| [FRONTEND.md](./FRONTEND.md) | 클래스·퍼블 규약 |
| [INTERACTIONS_AND_MOTION.md](./INTERACTIONS_AND_MOTION.md) | 인터랙션 범위·성능 |
| [QUALITY_SCORE.md](./QUALITY_SCORE.md) | 게이트 총괄 |
