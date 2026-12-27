---
title: '아이템 17 변경 관련된 오류 방지를 위해 readonly 사용하기'
order: 17
---

readonly number[] 는 **‘타입’** 이고 number[] 와 구분되는 몇 가지 특징이 있다.

- 배열의 요소를 읽을 수 있지만 쓸 수는 없다.
- `length` 를 읽을 수 있지만 바꿀 수 없다.
- 배열을 변경하는 `pop` 을 비롯한 다른 메서드를 호출할 수 없다.

readonly 는 얕게 동작한다. 객체의 readonly 배열이 있다면 그 객체 자체는 readonly 가 아니다.

## 참고 자료

[읽기 전용(readonly)](https://radlohead.gitbook.io/typescript-deep-dive/type-system/readonly)

- `ReadonlyArray<T>` 인터페이스
- `const`/`readonly` 차이점
