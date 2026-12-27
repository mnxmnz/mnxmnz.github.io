---
title: '아이템 54 객체를 순회하는 노하우'
order: 54
---

```ts
interface ABC {
  a: string;
  b: string;
  c: number;
}

function foo(abc: ABC) {
  for (const [k, v] of Object.entries(abc)) {
    k; // string
    v; // any
  }
}
```

- `Object.entries` 를 사용해서 객체의 키와 값을 순회할 수 있다.
