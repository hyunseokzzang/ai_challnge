# Lighthouse — 목표 90+

## 목표 점수 (기본)

대표 **템플릿·핵심 랜딩·주요 전환 페이지**에 대해, **모바일**(또는 팀 계약 환경) 기준:

| 카테고리 | 목표 |
|----------|------|
| Performance | **≥ 90** |
| Accessibility | **≥ 90** |
| Best Practices | **≥ 90** |
| SEO | **≥ 90** |

접근성 **실질 기준**은 Lighthouse 한 장에만 의존하지 말고 **`ACCESSIBILITY_KWCAG22.md`** 수동 검증을 병행한다.

## 측정 조건

- **시크릿/깨끗한 프로필** 또는 확장 프로그램 없는 브라우저.
- **throttling**: 팀이 정한 프로파일(예: 모바일 시뮬)을 문서화·고정한다.
- **빌드 산출물** 또는 스테이징 URL; 로컬만 가능하면 프리뷰 서버를 명시한다.
- 서드파티 스크립트(분석·채널)는 실제 배포와 동일하게 넣고, 점수 저하 시 `docs/exec-plans/`에 원인·완화를 남긴다.

## 90미만일 때

1. Lighthouse 상세·트레이스로 **주요 기여 요인**(LCP, CLS, TBT 등)을 기록한다.
2. 디자인·기획 변경이 필요하면 **Figma·스펙** 쪽 이슈로 되돌린다.
3. 일시적 예외는 **기간·담당·재측정 날짜**를 `docs/QUALITY_SCORE.md` 또는 실행 계획에 적는다.

## 도구

- Chrome DevTools → Lighthouse  
- CI 연동 시: 팀 표준(예: `lighthouse-ci`)을 정해 `docs/references/index.md`에 링크한다.
