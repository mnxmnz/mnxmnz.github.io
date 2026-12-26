---
title: '아이템 11 잉여 속성 체크의 한계 인지하기'
order: 11
---

<aside>

대부분 잉여가 아닌 ‘초과’로 번역한다.

</aside>

타입이 명시된 변수에 객체 리터럴을 할당할 때 타입스크립트는 해당 타입의 속성이 있는지, 그리고 ‘그 외 속성은 없는지’ 확인한다.

```ts
interface Room {
  numDoors: number;
  ceilingHeightFt: number;
}

const r: Room = {
  numDoors: 1,
  ceilingHeightFt: 10,
  elephant: 'present',
  // ERROR: 개체 리터럴은 알려진 속성만 지정할 수 있으며 'ROOM' 형식에 'elephant' 가 없음
};
```

```ts
const obj = {
  numDoors: 1,
  ceilingHeightFt: 10,
  elephant: 'present',
};

const r: Room = obj; // OK
```

첫 번째 예제는 구조적 타입 시스템에서 발생할 수 있는 중요한 종류의 오류를 잡을 수 있도록 “잉여 속성 체크”라는 과정이 수행되었다. 잉여 속성 체크 역시 조건에 따라 동작하지 않는다는 한계가 있고, 통상적인 할당 가능 검사와 함께 쓰이면 구조적 타이핑이 무엇인지 혼란스러워질 수 있다.

```ts
interface Options {
  title: string;
  darkMode?: boolean;
}

const o1: Options = document;
const o2: Options = new HTMLAnchorElement();
```

`document` 와 `HTMLAnchorElement` 의 인스턴스 모두 `string` 타입인 `title` 속성을 가지고 있기 때문에 할당문은 정상이다.

`document` 나 `new HTMLAnchorElement` 는 객체 리터럴이 아니기 때문에 잉여 속성 체크가 되지 않는다. 그러나 `{ title, darkmode }` 객체는 체크가 된다.

```ts
interface Room {
  numDoors: number;
  ceilingHeightFt: number;
}

interface Options {
  title: string;
  darkMode?: boolean;
}

const o: Options = { darkmode: true, title: 'Ski Free' };
// ERROR: 'Options' 형식에 'darkmode' 가 없음
```

```ts
const intermediate = { darkmode: true, title: 'Ski Free' };

const o: Options = intermediate; // OK
```

첫 번째 줄의 오른쪽은 객체 리터럴이지만, 두 번째 줄의 오른쪽은 객체 리터럴이 아니다. 따라서 잉여 속성 체크가 적용되지 않고 오류는 사라진다.

타입 단언문을 사용할 때에도 적용되지 않는다.

```ts
const o = { darkmode: true, title: 'Ski Free' } as Options; // OK
```

- 관련 자료: [타입스크립트 잉여 속성 검사 원리 이해하기](https://inpa.tistory.com/entry/TS-%F0%9F%93%98-%ED%83%80%EC%9E%85%EC%8A%A4%ED%81%AC%EB%A6%BD%ED%8A%B8-%EA%B0%9D%EC%B2%B4-%ED%83%80%EC%9E%85-%EC%B2%B4%ED%82%B9-%EC%9B%90%EB%A6%AC-%EC%9D%B4%ED%95%B4%ED%95%98%EA%B8%B0)

## 요약

- 객체 리터럴을 변수에 할당하거나 함수에 매개변수로 전달할 때 잉여 속성 체크가 수행된다.
- 잉여 속성 체크는 오류를 찾는 효과적인 방법이지만, 타입스크립트 타입 체커가 수행하는 일반적인 구조적 할당 가능성 체크와 역할이 다르다. 할당의 개념을 정확히 알아야 잉여 속성 체크와 일반적인 구조적 할당 가능성 체크를 구분할 수 있다.
- 잉여 속성 체크에는 한계가 있다. 임시 변수를 도입하면 잉여 속성 체크를 건너뛸 수 있다는 점을 기억해야 한다.
