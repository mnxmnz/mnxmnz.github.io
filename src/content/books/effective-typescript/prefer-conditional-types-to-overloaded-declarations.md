---
title: '아이템 50 오버로딩 타입보다는 조건부 타입을 사용하기'
order: 50
---

조건부 타입은 타입 공간의 `if` 구문과 같다.

```ts
function double<T extends number | string>(x: T): T extends string ? string : number;

function double(x: any) {
  return x + x;
}
```

- 조건부 타입은 자바스크립트의 삼항 연산자처럼 사용하면 된다.
- `T` 가 `string` 의 부분 집합이면(`string`, 또는 문자열 리터럴, 또는 문자열 리터럴의 유니온), 반환 타입이 `string` 이다.
- 그 외의 경우는 반환 타입이 `number` 이다.
