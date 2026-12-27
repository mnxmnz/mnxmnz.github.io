---
title: '아이템 22 타입 좁히기'
order: 22
---

타입 좁히기의 가장 일반적인 예시는 null 체크이다.

```ts
const el = document.getElementById('foo'); // 타입: HTMLElement | null

if (el) {
  el; // 타입: HTMLElement
  el.innerHTML = 'Party Time'.blink();
} else {
  el; // 타입: null
  alert('No element #foo');
}
```

## 요약

- 태그된/구별된 유니온과 사용자 정의 타입 가드를 사용하여 타입 좁히기 과정을 원활하게 만들 수 있다.
