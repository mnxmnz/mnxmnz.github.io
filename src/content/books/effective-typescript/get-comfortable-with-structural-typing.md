---
title: '아이템 4 구조적 타이핑에 익숙해지기'
order: 4
---

자바스크립트가 덕 타이핑 기반이고 타입스크립트가 이를 모델링하기 위해 구조적 타이핑을 사용함을 이해해야 한다.

```ts
interface Vector2D {
  x: number;
  y: number;
}

function calculateLength(v: Vector2D) {
  return Math.sqrt(v.x * v.x + v.y * v.y);
}

interface NamedVector {
  name: string;
  x: number;
  y: number;
}

const v: NamedVector = { x: 3, y: 4, name: 'Zee' };

calculateLength(v); // 5
```

`NamedVector` 의 구조가 `Vector2D` 와 호환되기 때문에 `calculateLength` 호출이 가능하다. 여기서 ‘구조적 타이핑’이라는 용어가 사용된다.

<aside>

덕타이핑의 장점은?

- 테스트 로직이나 특정 무언가를 모킹하는 것을 만들 때 수월하다.
- class 하나만 만들어서 사용할 수 있다. → Java 를 활용하면 다형성을 활용해서 어렵다.
- 객체를 생성하는 비용이 낮다.
- 빠른 개발이 가능하다.

</aside>
