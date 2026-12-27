---
title: '아이템 49 콜백에서 this에 대한 타입 제공하기'
order: 49
---

```ts
class C {
  vals = [1, 2, 3];
  logSquares() {
    for (const val of this.vals) {
      console.log(val * val);
    }
  }
}

const c = new C();

c.logSquares();
```

```ts
const c = new C();
const method = c.logSquares;

method();
// Cannot read properties of undefined (reading 'vals')
```

- `c.logSquares()` 가 실제로는 두 가지 작업을 수행해서 문제가 발생한다.
  - `C.prototype.logSquares` 를 호출하고 `this` 의 값을 `c` 로 바인딩한다.
- `logSquares` 의 참조 변수를 사용함으로써 두 가지 작업을 분리했고 `this` 의 값은 `undefined` 로 설정된다.

## 요약

- `this` 바인딩이 동작하는 원리를 이해하자.
- 콜백 함수에서 `this` 를 사용해야 한다면 타입 정보를 명시하자.
