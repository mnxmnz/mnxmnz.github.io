---
title: '아이템 2 타입스크립트 설정 이해하기'
order: 2
---

타입스크립트 설정을 제대로 사용하려면, **noImplicitAny** 와 **strictNullChecks** 를 이해해야 한다.

**noImplicitAny** 는 변수들이 미리 정의된 타입을 가져야 하는지 여부를 제어한다.

**strictNullChecks** 는 `null` 과 `undefined` 가 모든 타입에서 허용되는지 확인하는 설정이다.

타입스크립트에서 엄격한 체크를 하고 싶다면 strict 설정을 고려해야 한다.

<aside>

```ts
// noImplicitAny가 먼저 설정되지 않고 strictNullChecks만 설정됐을 경우의 문제점

const el = document.getElementById('status');

function getTextContent(el) {
  return el.textContent;
}

getTextContent(el).textContent = 'Ready';
getTextContent(null).textContent = 'Ready';

// any 를 거치면서 null 체크를 할 수 없음
```

</aside>
