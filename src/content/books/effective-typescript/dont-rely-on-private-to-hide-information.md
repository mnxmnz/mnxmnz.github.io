---
title: '아이템 56 정보를 감추는 목적으로 private 사용하지 않기'
order: 56
---

public, protected, private 같은 접근 제어자는 타입스크립트 키워드라서 컴파일 후 제거된다.

자바스크립트에서 정보를 숨기기 위해 가장 효과적인 방법은 클로저를 사용하는 것이다.

비공개 필드 기능도 사용할 수 있다. 접두사로 #를 붙여서 타입 체크와 런타임 모두에서 비공개로 만드는 역할을 한다.

<aside>

[타입스크립트 접근제한자(public, protected, private)](https://www.howdy-mj.me/typescript/access-modifiers)

</aside>
