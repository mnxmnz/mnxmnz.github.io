---
title: '9장 타입 제한자'
order: 9
---

## 9.1 top 타입

top 타입은 시스템에서 가능한 모든 값을 나타낸다. 모든 타입은 top 타입에 할당할 수 있다.

### 9.1.1 any 다시 보기

any 타입은 top 타입처럼 작동할 수 있다. any는 일반적으로 `console.log`의 매개변수와 같이 모든 타입의 데이터를 받는 위치에서 사용한다.

어떤 값이든 될 수 있음을 나타내기 위해서는 unknown 타입이 안전하다.

### 9.1.2 unknown

unknown 타입과 any 타입의 주요 차이점은 unknown 타입의 값을 훨씬 더 제한적으로 취급한다는 점이다.

- 타입스크립트는 unknown 타입 값의 속성에 직접 접근할 수 없다.
- unknown 타입은 top 타입이 아닌 타입에는 할당할 수 없다.

## 9.2 타입 서술어

> **타입 서술어(사용자 정의 타입 가드)**: 인수가 특정 타입인지 여부를 나타내기 위해 boolean 값을 반환하는 함수를 위한 구문

타입 서술어는 일반적으로 매개변수로 전달된 인수가 매개변수의 타입보다 더 구체적인 타입인지 여부를 나타낼 때 사용한다. 타입 서술어의 반환 타입은 매개변수의 이름, is 키워드, 특정 타입으로 선언할 수 있다.

```ts
function typePredicate(input: WideType): input is NarrowType {
  // ...
}
```

타입 서술어는 속성이나 값의 타입을 확인하는 것 이상을 수행해 잘못 사용하기 쉬우므로 가능하면 피하는 것이 좋다. 대부분은 간단한 타입 서술어만으로도 충분하다.

## 9.3 타입 연산자

### 9.3.1 keyof

> **keyof**: 기존에 존재하는 타입을 사용하고 해당 타입에 허용되는 모든 키의 조합을 반환하는 연산자

keyof는 존재하는 타입의 키를 바탕으로 유니언 타입을 생성하는 기능이다.

### 9.3.2 typeof

> **typeof**: 제공되는 값의 타입을 반환하는 연산자

값의 타입을 수동으로 작성하는 것이 복잡할 때 사용하면 유용하다.

typeof 타입 연산자는 시각적으로 주어진 값이 어떤 타입인지를 반환할 때 사용하는 런타임 typeof 연산자처럼 보이지만 이 둘은 차이가 있다.

- 자바스크립트 typeof: 타입에 대한 문자열 이름을 반환하는 런타임 연산자
- 타입스크립트 typeof: 타입스크립트에서만 사용할 수 있으며 컴파일된 자바스크립트 코드에는 나타나지 않음

## 9.4 타입 어서션

> **타입 어서션(타입 캐스트)**: 값의 타입에 대한 타입 시스템의 이해를 재정의하기 위한 구문

다른 타입을 의미하는 값의 타입 다음에 as 키워드를 배치한다.

```ts
const rawData = '["grace", "frankie"]';

JSON.parse(rawData);

JSON.parse(rawData) as string[];

JSON.parse(rawData) as [string, string];

JSON.parse(rawData) as ['grace', 'frankie'];
```

### 9.4.1 포착된 오류 타입 어서션

Error 클래스의 인스턴스를 발생시킬 거라 틀림없이 확신하면 타입 어서션을 사용해 포착된 어서션을 오류로 처리할 수 있다.

```ts
try {
  // 오류를 발생시키는 코드
} catch (error) {
  console.warn((error as Error).message);
}
```

발생된 오류가 예상된 오류 타입인지 확인하기 위해 instanceof 검사와 같은 타입 내로잉을 사용하는 것이 더 안전하다.

### 9.4.2 non-null 어서션

non-null 어서션은 타입이 null 또는 undefined가 아니라고 간주한다.

non-null 어서션은 값을 반환하거나 존재하지 않는 경우 undefined를 반환하는 Map.get과 같은 API에서 유용하다.

## 9.5 const 어서션

const 어서션은 배열, 원시 타입, 값, 별칭 등 모든 값을 상수로 취급해야 함을 나타내는 데 사용한다. as const는 수신하는 모든 타입에 다음 세 가지 규칙을 적용한다.

- 배열은 가변 배열이 아니라 읽기 전용 튜플로 취급된다.
- 리터럴은 일반적인 원시 타입과 동등하지 않고 리터럴로 취급된다.
- 객체의 속성은 읽기 전용으로 간주된다.

```ts
const arr = [0, '']; // (number | string)[]
```

```ts
const arr = [0, ''] as const; // readonly [0, ""]
```

---

추가 참고 자료

- [TypeScript Top Types. In mathematical logic, a top type is… | by Nupur Kinger | EQS Engineering Blog | Medium](https://medium.com/eqs-tech-blog/typescript-top-types-db174c0bc668)
