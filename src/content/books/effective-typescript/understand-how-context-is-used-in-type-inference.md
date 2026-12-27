---
title: '아이템 26 타입 추론에 문맥이 어떻게 사용되는지 이해하기'
order: 26
---

```ts
type Language = 'JavaScript' | 'TypeScript' | 'Python';

function setLanguage(language: Language) {
  /* ... */
}

setLanguage('JavaScript');

let language = 'JavaScript';
setLanguage(language);
// ERROR: 'string' 형식의 인수는 'Language' 형식의 매개 변수에 할당될 수 없습니다.
```

- 타입스크립트는 할당 시점에 타입을 추론하여 오류가 발생한다.

## 요약

- 변수를 뽑아서 별도로 선언했을 때 오류가 발생한다면 타입 선언을 추가해야 한다.
