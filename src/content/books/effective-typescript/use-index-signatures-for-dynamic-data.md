---
title: '아이템 15 동적 데이터에 인덱스 시그니처 사용하기'
order: 15
---

타입에 ‘인덱스 시그니처’를 명시하여 유연하게 매핑을 표현할 수 있다.

```ts
type Rocket = { [property: string]: string };

const rocket: Rocket = {
  name: 'Falcon 9',
  variant: 'v1.0',
  thrust: '4,940 kN',
}; // OK
```

## 요약

- 런타임 때까지 객체의 속성을 알 수 없을 때만 인덱스 시그니처를 사용한다.
