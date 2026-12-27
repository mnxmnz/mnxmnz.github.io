---
title: '아이템 14 타입 연산과 제너릭 사용으로 반복 줄이기'
order: 14
---

반복을 줄이는 가장 간단한 방법은 타입에 이름을 붙이는 것이다.

```ts
function distance(a: { x: number; y: number }, b: { x: number; y: number }) {
  return Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2));
}
```

```ts
interface Point2D {
  x: number;
  y: number;
}

function distance(a: Point2D, b: Point2D) {
  /* ... */
}
```
