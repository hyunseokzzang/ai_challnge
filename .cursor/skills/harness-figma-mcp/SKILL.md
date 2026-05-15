---
name: harness-figma-mcp
description: >-
  Imports UI from Figma via Cursor MCP for the Harness publishing workspace: specs,
  tokens, breakpoints, responsive drafts (mode A per-breakpoint Figma vs mode B
  markup/content-first fluid layout—no zoom/scale fakery), kebab-case classes,
  MCP-backed pixels where frames exist. Use when building or updating markup/CSS
  from Figma, Figma MCP, design frames, node IDs, 디자인 시안, 피그마, 피그마 MCP,
  or 반응형 초안.
---

# Harness + Figma MCP

## 진입 순서

1. **단일 근본 문서**(저장소 기준): `harness-bundle/docs/FIGMA_MCP.md` 본문 — 특히 **「반응형 초안 작성」(모드 A/B)** · **「반응형 작업 초안 구성 절차」** · 부록(매핑 표·초안 패키지 템플릿·체크리스트·티켓용 한 줄 요약).
2. 교차 규격: `harness-bundle/docs/STYLEGUIDE.md` 「단위 (`html` · `rem`)」·「간격·그리드」(레이아웃 단·**fixed/absolute 예외**), `harness-bundle/docs/FRONTEND.md`, MCP 출력은 `FIGMA_MCP.md` 「MCP 산출물 필터링 · 재조정」(항목 4: 섹션 반복→`fixed` 단일 DOM, 섹션 한정→`relative`+`absolute`)을 통과.
3. MCP 도구 이름은 Cursor에 설치된 Figma MCP 정의를 따른다.

## 핵심 규약 (요약)

- 시안과의 **픽셀 정밀 정합**에 쓰는 수치·문구는 **MCP 또는 합의된 내보낸 스펙**에서 확인된 것만 사용한다.
- 브레이크포인트·토큰 이름은 **Figma·계약 스펙 우선**, 없으면 STYLEGUIDE 기본값을 **참고**할 수 있다.
- **폭별 Figma가 없을 때**: `zoom` / **`transform: scale()`** 등으로만 맞추지 않는다 — **`FIGMA_MCP.md` 모드 B**로 마크업·콘텐츠 기준 유동 초안.
- 클래스는 **케밥케이스**만. MCP 출력의 `__`/`--` 는 하이픈 형태로 바꾼다.
- 스펙·node ID 경로 규약은 `FIGMA_MCP.md` 식별자 고정 단락을 따른다.

## 반응형 작업 초안 (요청 시)

`specs/`에 **초안 모드 A 또는 B**를 먼저 명시한다.

### 모드 A — 폭별 프레임 있음

1. **구조**: `ARCHITECTURE.md` / `harness.layout.json` 로 경로 확정.
2. **스펙**: 매핑 표에 **폭별 node ID** 채움. 부록 **「반응형 초안 패키지 템플릿」**.
3. **MCP**: 표의 **각 노드 ID마다** 컨텍스트(및 가능하면 스크린샷).
4. **산출**: HTML + CSS에서 **미디어쿼리 블록의 픽셀 정밀 값은 해당 폭 MCP 확인분만**.

### 모드 B — 폭별 프레임 없음 (마크업·콘텐츠 기준)

1. **구조**: 동일.
2. **스펙**: 마크업·콘텐츠 절 필수. 매핑 표의 노드 ID는 **대표만** 있어도 됨.
3. **MCP**: **대표 1회**(또는 소수)로 색·타이포·간격 근거.
4. **산출**: **시맨틱 DOM·블록 구조**를 기준으로 flex/grid/`clamp`/유동 패턴 중심 CSS. 확인된 스타일만 MCP에서 가져오고 **스케일 조정으로 시안 흉내 금지**.

부록 티켓 한 줄 요약은 모드별 블록 중 하나를 복사한다.

자세한 절차는 **`FIGMA_MCP.md`** 전체에 두고, 이 스킬은 대체하지 않는다.
