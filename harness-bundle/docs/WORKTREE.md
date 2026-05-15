# Worktree에서 작업·검증

[OpenAI 하네스 엔지니어링](https://openai.com/ko-KR/index/harness-engineering/)에서는 **브랜치·작업별로 별도 작업 트리(worktree)** 를 두고, 그 안에서 앱을 띄워 **검증까지 분리**하는 패턴을 썼다.  
이 문서는 **퍼블리싱 팀**이 같은 방식으로 **동시에 여러 작업을 격리**할 때의 약속이다.

## 전제

- **Git을 쓰는 경우**: `git worktree`로 메인 클론과 **다른 디렉터리**에 같은 저장소의 다른 브랜치를 연다.
- **Git을 쓰지 않는 경우**: 작업마다 **폴더를 복제**하거나, 클라이언트별 루트를 나누는 것으로 **같은 효과**(소스·산출물 격리)를 내면 된다.

하네스 문서(저장소 루트 `AGENTS.md`, `harness-bundle/docs/`)는 **각 작업 복사본에 동일하게** 두거나, 단일 “문서 전용” 클론을 참조해도 되되, **그 작업에서 따르는 품질 게이트는 동일**하다.

## 작업 절차 (권장)

1. **작업 단위마다 독립 트리**  
   예: `../client-a-nav-fix`, `../client-b-hero` 처럼 경로를 분리한다.

2. **Cursor**  
   검증·에이전트 작업 시 **해당 worktree(또는 복제 폴더)를 워크스페이스 루트로 연다.**  
   상위 폴더만 열어두면 `.cursor/rules`가 안 맞을 수 있다.

3. **로컬 미리보기**  
   정적 서버·빌드 프리뷰를 **이 트리의 산출물 루트**에서 띄운다.  
   작업이 동시에 여러 개면 **포트를 겹치지 않게** 정한다(예: 5173, 5174…). RUNBOOK이나 `docs/RELIABILITY.md`에 표로 둘 수 있다.

4. **Figma·스펙**  
   [FIGMA_MCP.md](./FIGMA_MCP.md) 절차는 동일. 파일/프레임 ID는 티켓·스펙에 worktree 이름 또는 브랜치명을 적어 혼선을 막는다.

## 검증 (worktree별로 반복)

**품질 게이트는 저장소 위치와 무관하게 동일**하다. 다만 입력 URL·파일 경로만 **지금 연 worktree 기준**으로 맞춘다.

| 게이트 | 이 worktree에서 할 일 |
|--------|------------------------|
| W3C 마크업/CSS | 이 트리에서 빌드·저장한 HTML/CSS를 검사기에 넣거나, 이 트리에서 뜨는 **미리보기 URL**을 넣는다. |
| Lighthouse | 브라우저에서 **이 트리의 미리보기 URL**로 대표 페이지를 연 뒤 측정한다. 조건은 [LIGHTHOUSE.md](./LIGHTHOUSE.md). |
| 접근성 | 동일 URL·동일 체크리스트 ([ACCESSIBILITY_KWCAG22.md](./ACCESSIBILITY_KWCAG22.md)). |
| JS/CSS 검토 | [VERIFICATION_JS_CSS.md](./VERIFICATION_JS_CSS.md) — 소스는 항상 **현재 worktree 내 경로**만 본다. |

한 작업이 끝나면 **다른 worktree에 결과를 섞어 넣지 않고**, 합류는 명시적인 병합·반영 규칙(팀 RUNBOOK)에 따른다.

## 에이전트·자동화

- 에이전트(OpenAI 글의 Codex 등)에게 **“이 세션의 루트는 이 경로”** 라고 고정시키면, worktree마다 **독립 컨텍스트**로 검증하기 쉽다.
- 로그·스크린샷·Lighthouse 리포트를 남길 때 **worktree 경로 또는 브랜치 이름**을 파일명·메모에 포함한다.

## 관련

- 구조 맵: [../ARCHITECTURE.md](../ARCHITECTURE.md)  
- 배포·환경 확인 확장: [RELIABILITY.md](./RELIABILITY.md)
