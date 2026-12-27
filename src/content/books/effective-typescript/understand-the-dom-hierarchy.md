---
title: '아이템 55 DOM 계층 구조 이해하기'
order: 55
---

DOM 계층의 타입

| 타입              | 예시                         |
| ----------------- | ---------------------------- |
| EventTarget       | window, XMLHttpRequest       |
| Node              | document, Text, Comment      |
| Element           | HTMLElement, SVGElement 포함 |
| HTMLElement       | `<i>`, `<b>`                 |
| HTMLButtonElement | `<button>`                   |

- DOM 직접 핸들링 → addEventListener → event propagation 발생 → 하나의 DOM 만 선택해도 많은 DOM 을 선택한 것과 같은 결과 → 사이드 이펙트 발생하면 추적 어려움
