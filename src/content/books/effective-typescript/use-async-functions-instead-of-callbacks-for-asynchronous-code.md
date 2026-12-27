---
title: '아이템 25 비동기 코드에는 콜백 대신 async 함수 사용하기'
order: 25
---

병렬로 페이지를 로드하고 싶다면 `Promise.all` 을 사용해서 프로미스를 조합하면 된다.

```ts
async function fetchPages() {
  const [response1, response2, response3] = await Promise.all([fetch(url1), fetch(url2), fetch(url3)]);
  // ...
}
```

## 요약

- 콜백보다는 프로미스를 사용하는 게 코드 작성과 타입 추론 면에서 유리하다.
