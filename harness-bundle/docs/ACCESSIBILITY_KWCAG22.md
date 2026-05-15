# 접근성 — KWCAG 2.2 정합

## 기준

- 국내 지침 **한국형 웹 콘텐츠 접근성 지침(KWCAG) 2.2**에 **위반되지 않도록** 구현한다.
- 기술 세부 판단은 **WCAG 2.2** 원칙·성공 기준(특히 **수준 AA**)과 WAI 문서를 함께 참고한다.  
  공식 요약: [WCAG 2.2 Quick Reference](https://www.w3.org/WAI/WCAG22/quickref/?versions=2.2)

KWCAG/WCAG 전문 검사 도구 결과는 클라이언트나 공공 과제 요구에 맞춰 보관한다.

## 퍼블 단계 필수 체크 (요약)

**知覚 Perceivable**

- 모든 비텍스트 콘텐츠에 적절한 **대체 텍스트**(장식은 빈 alt 또는 `alt=""`).
- **색만으로 정보를 전달하지 않는다.** (링크·필오·상태에 추가 단서.)
- **명도 대비** 텍스트/아이콘은 AA 기준을 만족(대형 텍스트·비필수 UI는 정책에 명확히).

**운영 Operable**

- **키보드만으로** 모든 기능 사용 가능. 보이는 포커스(`:focus-visible`).
- `skip link`(건너뛰기) 등 **블록 반복** 완화.
- 자동 재생·시간 제한·애니메이션은 멈춤·연장·줄이기 수단을 검토.

모션·전환 **구현 세부**(브라우저 성능·라이브러리·reduced-motion 적용 방법)는 [INTERACTIONS_AND_MOTION.md](./INTERACTIONS_AND_MOTION.md)를 따른다.

**이해 Understandable**

- 폼: **레이블**과 컨트롤을 프로그램적으로 연결(`label for` / `aria-labelledby` 등).
- 오류: 식별·설명·수정 제안(가능 시).
- 언어: 페이지 및 외국어 런에 `lang` 적용.

**견고 Robust**

- 검증된 마크업·역할 사용; **ARIA**는 [ARIA in HTML](https://www.w3.org/TR/html-aria/)에서 허용되는 패턴만.

## 에이전트·팀 워크플로

1. 새 컴포넌트·섹션은 위 항목을 **자가 점검** 후 구현을 마친다.
2. **자동 검사**(axe, Lighthouse 접근성 등) + **키보드 실사**를 대표 템플릿에 적용한다.
3. 클라이언트별 추가 조항(예: 특정 스크린리더 조합)은 `docs/product-specs/`에 적는다.

## 금지·주의

- `tabindex` 양수, 불필요한 `role="presentation"` 남용, 장식 이미지에 장황한 alt.
- “클릭하세요”만 링크 텍스트로 쓰기, 동일한 링크 텍스트가 서로 다른 목적지로 가기.
