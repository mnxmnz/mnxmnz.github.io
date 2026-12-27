---
title: '아이템 13 타입과 인터페이스의 차이점 알기'
order: 13
---

인터페이스는 유니온 타입과 같은 복잡한 타입을 확장하지 못한다. 복잡한 타입을 확장하고 싶으면 타입과 `&` 를 사용해야 한다.

인터페이스는 보강(augment)이 가능하다.

```ts
interface IState {
  name: string;
  capital: string;
}
interface IState {
  population: number;
}
const wyoming: IState = {
  name: 'Wyoming',
  capital: 'Cheyenne',
  population: 500_000,
}; // OK
```

이렇게 속성을 확장하는 것을 ‘선언 병합’이라고 한다. 선언 병합은 주로 타입 선언 파일에서 사용한다.
