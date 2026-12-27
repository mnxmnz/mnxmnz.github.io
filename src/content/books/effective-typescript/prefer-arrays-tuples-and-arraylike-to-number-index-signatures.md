---
title: '아이템 16 number 인덱스 시그니처보다는 Array, 튜플, ArrayLike를 사용하기'
order: 16
---

어떤 길이를 가지는 배열과 비슷한 형태의 튜플을 사용하고 싶다면 타입스크립트에 있는 `ArrayLike` 타입을 사용한다.

```ts
const xs = [1, 2, 3];

function checkedAccess<T>(xs: ArrayLike<T>, i: number): T {
  if (i < xs.length) {
    return xs[i];
  }

  throw new Error(`Attempt to access ${i} which is past end of array.`);
}
```

## 요약

- 인덱스 시그니처에 `number` 를 사용하기보다 `Array` , 튜플, `ArrayLike` 타입을 사용하는 것이 좋다.
