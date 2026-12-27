---
title: '아이템 8 타입 공간과 값 공간의 심벌 구분하기'
order: 8
---

타입스크립트의 심벌(`symbol`)은 타입 공간이나 값 공간 중의 한 곳에 존재한다.

타입 선언(`:`) 또는 단언문(`as`) 다음에 나오는 심벌은 타입인 반면, `=` 다음에 나오는 모든 것은 값이다.

`class` 와 `enum` 은 상황에 따라 타입과 값 두 가지 모두 가능한 예약어이다.
클래스가 타입으로 쓰일 때는 형태(속성과 메서드)가 사용되는 반면, 값으로 쓰일 때는 생성자가 사용된다.

<aside>

enum 컴파일

- [enum 타입](https://yamoo9.gitbook.io/typescript/types/enum)

</aside>

<aside>

in 연산자

- [in 연산자 - JavaScript | MDN](https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Operators/in)

</aside>
