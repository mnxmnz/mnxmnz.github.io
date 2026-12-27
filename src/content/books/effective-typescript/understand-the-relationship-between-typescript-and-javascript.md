---
title: '아이템 1 타입스크립트와 자바스크립트의 관계 이해하기'
order: 1
---

타입스크립트는 자바스크립트의 상위 집합이다.

타입스크립트 타입 시스템은 전반적으로 자바스크립트 동작을 모델링한다.

<aside>

책에 나와있는 예제만 보면 법칙이 모호해 보이지만 모든 자료형에 대해서 열거해보면 법칙은 명확하다.

```ts
const a = null + 7;
const b = [] + 12;
```

연산자가 문자열을 이어붙이는 경우(피연산자가 하나라도 String 타입)는 Symbol 을 제외하고 모두 가능하다. Symbol 을 붙일 수 없는 이유는 spec 상에 잘 정의되어 있다.

요약하자면 + 연산자의 피연산자가 하나라도 String 이면 ToString(피연산자) 을 수행하여 값을 가져오는데 피연산자가 Symbol 인 경우만 TypeError exception 을 throw 한다.

그 외에는 산술연산자로 동작하기 때문에 Numeric types(Number, BigInt) 만 가능하다.

- [ECMAScript® 2025 Language Specification](https://tc39.es/ecma262/multipage/ecmascript-data-types-and-values.html#sec-ecmascript-data-types-and-values)
- [ECMAScript® 2025 Language Specification](https://tc39.es/ecma262/#prod-AdditiveExpression)
- [ECMAScript® 2025 Language Specification](https://tc39.es/ecma262/#sec-applystringornumericbinaryoperator)
- [ECMAScript® 2025 Language Specification](https://tc39.es/ecma262/#sec-tostring)

</aside>
