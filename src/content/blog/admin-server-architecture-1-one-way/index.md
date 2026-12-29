---
title: '어드민 서버 아키텍처 ① — 의존은 아래로만'
description: 'AI 에이전트가 코드를 많이 쓰는 어드민 서버의 지금 구조입니다. controller → service → repository → domain 한 방향 계층, DTO 를 controller 에서 바꾸는 이유, usecase 와 service 의 경계, DDD 를 어디까지 쓰는지.'
pubDate: 2026-12-29
category: architecture
platform: backend
tags: ['backend', 'spring', 'architecture', 'layered-architecture', 'ddd', 'ai-agent']
draft: false
---

> **어드민 서버 아키텍처 시리즈**
> ① 의존은 아래로만 (이 글) · [② 어긋난 의존과 고친 것](../admin-server-architecture-2-what-went-wrong/) · [③ 규칙 0개에서 가드까지](../admin-server-architecture-3-how-we-moved/)
>
> 같은 생각을 앱과 웹에 적용한 이야기는 [안드로이드 앱 아키텍처 시리즈](../android-architecture-1-one-truth/) 와 [프론트엔드 아키텍처 설계 시리즈](../web-admin-architecture-1-structure/) 에 있습니다.

## 한 줄로

**어드민 서버는 controller → service → repository → domain 계층으로 나뉘고, 의존은 아래로만 흐릅니다.** 에이전트가 코드를 많이 쓰는 만큼, 이 한 방향을 규칙 문서에 적고 빌드보다 먼저 도는 가드(규칙 위반을 자동으로 검사하는 스크립트)로 지킵니다. 지금 방향 가드의 위반은 0건입니다.

어드민 서버는 이름과 달리 관리 기능만 맡지 않습니다. [웹 어드민](../web-admin-architecture-1-structure/)(운영자 · CS · 콘텐츠 담당자가 쓰는 사내 운영 도구)이 부르는 관리 API 와 함께, 앱이 쓰는 사용자 · 가족 · 기기 정보와 로그인 토큰 발급도 이 서버가 맡습니다. Spring Boot 와 JPA 로 만들었고, 자바 파일은 테스트를 빼고 1,418개입니다.

시리즈에 나오는 «지금» 숫자는 모두 2026년 12월 22일의 통합 브랜치에서 센 값입니다. 이 글은 지금의 구조와 그 이유를, [②편](../admin-server-architecture-2-what-went-wrong/) 은 거꾸로 가던 의존과 그것을 고친 사례를, [③편](../admin-server-architecture-3-how-we-moved/) 은 규칙 문서에 규칙이 하나도 없던 때부터 가드가 생기기까지를 다룹니다.

## 계층과 의존 방향

![어드민 서버의 계층. 자바 파일 1,418개 기준으로 controller(442) → service(524, usecase 포함) → repository(88) → domain(138) 순서로 아래로만 의존하고, service 는 domain 을 바로 써도 된다. client(60)는 다른 서비스로 가는 어댑터로 service 와 같은 레벨에 있고, exception 리프(59)는 모든 계층이 쓰지만 다른 계층을 부르지 않는다. 위로 가는 의존과 controller 가 repository · domain 을 바로 쓰는 것은 금지다](./layers.svg)

| 계층 | 파일 | 하는 일 |
| --- | --- | --- |
| **controller** | 442 | HTTP 입출력, 요청 검증, 요청을 서비스 DTO 로 바꾸기, 응답 조립 |
| **service** | 524 | 업무 흐름 조율, 여러 도메인 · 외부 호출 엮기, 엔티티 ↔ DTO 변환, 규칙으로 정한 트랜잭션 경계 |
| **repository** | 88 | 저장과 조회(JpaRepository · QueryDSL) |
| **domain** | 138 | 엔티티, 값, 도메인 규칙(어긋나면 예외를 던진다) |

이 밖에 계층이 아닌 곳은 아래와 같습니다.

- **client**(60): 다른 내부 서비스를 부르는 어댑터입니다. service 와 같은 레벨에 있고, service 가 부릅니다.
- **exception 리프**(59): 오류 코드와 예외 타입입니다. 모든 계층이 쓸 수 있지만, 이 리프는 어떤 계층도 부르지 않습니다. 리프를 따로 둔 이유는 [②편](../admin-server-architecture-2-what-went-wrong/) 에 있습니다.
- **계층 밖**(107): 설정, 보안, 로깅, 공통 유틸, 이벤트 발행 같은 것입니다. 가드가 방향을 검사하지 않아 리뷰로 봅니다.

규칙은 이렇습니다. **계층 의존은 아래로만 갑니다.** 위로 가는 것과, controller 가 service 를 건너뛰고 repository 나 domain 을 바로 쓰는 것은 금지입니다. 반면 service 는 엔티티를 DTO 로 바꾸는 일을 맡아 domain 을 바로 쓸 수 있습니다.

왜 한 방향일까요. 화살표가 한쪽으로만 향하면 아래 계층을 바꿀 때 영향이 위로만 퍼지고, 위를 바꿀 때는 아래가 모릅니다. 양쪽으로 향하면 어디를 고쳐도 반대쪽을 같이 봐야 합니다. 이 저장소는 AI 에이전트가 코드를 많이 쓰는 곳이라, «조심해서 쓰겠지» 대신 규칙으로 막아 둡니다. 이 생각은 [왜 아키텍처인가](../why-architecture-in-ai-era/) 에 더 자세히 적었습니다.

## 요청 객체는 어디서 서비스 DTO 로 바꾸나

규칙에는 이런 줄도 있습니다. **요청 객체를 서비스 DTO 로 바꾸는 일은 controller 쪽이 맡고, 서비스 DTO 는 controller 의 요청 타입을 받지 않습니다.**

```java
// controller 쪽 요청 클래스가 스스로 서비스 DTO 로 바뀐다
public class PostDeviceActivationRequest {
    public DeviceActivationDTO toDeviceActivationDTO() { ... }
}

// controller 는 바꾼 DTO 만 service 에 넘긴다
deviceManagementService.activateDevice(request.toDeviceActivationDTO());
```

반대로 서비스 DTO 의 생성자가 요청 클래스를 받으면(`new DeviceActivationDTO(request)`), service 가 controller 의 타입을 알게 됩니다. 아래 계층이 위 계층을 아는, 거꾸로 가는 의존입니다. 실제로 이런 곳이 세 군데 있었고, 지금의 규칙은 그것을 정리하면서 생겼습니다([②편](../admin-server-architecture-2-what-went-wrong/)).

## usecase 와 service — 경계는 정했고 코드는 아직 섞여 있다

service 폴더 안에는 usecase 가 있습니다. 인터페이스 29개와 구현 클래스 28개가 9개 도메인에 있습니다. 오랫동안 이 usecase 를 언제 만들고, 언제 service 에서 바로 처리하는지 정해 둔 것이 없었고, 코드에는 «service → repository» 흐름과 «service → usecase → repository» 흐름이 함께 있었습니다.

2026년 11월에 경계를 정했습니다.

| 구분 | 맡는 일 | 갖지 않는 것 |
| --- | --- | --- |
| **usecase** | 넘겨받은 도메인 객체(엔티티 · 값 객체)로 업무 규칙을 판단하고 도메인 객체를 돌려줌 | repository · 트랜잭션 · 다른 서비스 호출 |
| **service** | repository 에서 읽어 usecase 에 넘기고 결과를 저장, 트랜잭션과 다른 서비스 호출 | — |

DDD 용어로 하면 usecase 는 도메인 서비스에 가깝습니다. 폴더는 service 아래에 있지만 규칙 문서는 usecase 를 도메인 계층으로 간주합니다. 방향 가드만 아직 폴더 이름대로 service 로 인식합니다. 그래서 아래에 나오는, repository 를 가진 usecase 는 이 가드의 위반으로 잡히지 않습니다.

### 배너에서 먼저 옮겨 봤다

경계를 정한 날, 앱에 보여 줄 배너를 다루는 usecase 셋을 먼저 옮겼습니다. 배너를 만들 때는 시간대가 기존 배너와 겹치지 않는지 확인해야 합니다. 전에는 usecase 가 repository 를 직접 불러 확인하고 저장까지 했습니다. 아래는 구조만 남기고 줄인 코드입니다.

```java
// 전 — usecase 가 저장소와 트랜잭션을 갖는다
@Transactional
public Banner create(Long characterId, Long min, Long max) {
    validateNoOverlap(bannerRepository.findAllByCharacterId(characterId), min, max);
    return bannerRepository.save(Banner.create(characterId, min, max));
}

// 후 — usecase 는 넘겨받은 도메인 객체로 규칙만 판단한다
public Banner create(Long characterId, Long min, Long max, List<Banner> sameCharacterBanners) {
    validateNoOverlap(sameCharacterBanners, min, max);
    return Banner.create(characterId, min, max);
}

// 후 — service 가 읽어서 넘기고, 돌려받은 것을 저장한다
@Transactional
public Banner create(Long characterId, Long min, Long max) {
    List<Banner> sameCharacterBanners = bannerRepository.findAllByCharacterId(characterId);
    return bannerRepository.save(bannerUseCase.create(characterId, min, max, sameCharacterBanners));
}
```

옮기고 나니 규칙 테스트에 repository mock 이 필요 없어졌고, 도메인 객체를 만들어 넘기게 되었습니다. 다른 서비스를 부르는 이미지 업로드는 전부터 트랜잭션을 열기 전에 끝났고, 옮긴 뒤에도 그 순서를 지켰습니다. API 와 오류 코드는 그대로입니다.

대가도 있습니다. 배너 usecase 를 옮기는 데 테스트까지 20개 파일이 바뀌었고, 874줄이 늘고 582줄이 줄었습니다. 저장 순서와 조회 횟수처럼 usecase 안에 있던 것을 service 쪽 테스트로 다시 확인해야 했습니다.

### 남은 코드

나머지는 대부분 아직 옮기지 못했습니다. usecase 구현 28개 중 **22개가 지금도 repository 를 import** 하고, 2개는 repository 는 없지만 트랜잭션이나 다른 서비스 호출을 갖고 있습니다. 서비스 구현은 74개 중 47개가 repository 를 import 하지만, 새 경계에서는 이쪽이 맞는 방식입니다. 줄여야 할 것은 usecase 쪽의 이 24개입니다.

옛 코드를 한꺼번에 바꾸지는 않습니다. 그 파일을 새로 쓰거나 다시 쓸 때 맞춥니다. 이 경계를 검사하는 가드도 아직 없어서 리뷰로 봅니다. 이 이야기는 [③편](../admin-server-architecture-3-how-we-moved/) 끝에서 다시 봅니다.

## DDD 는 어디까지

이 서버는 DDD 를 바탕으로 계층을 나눕니다. 규칙 문서에는 애그리거트 표도 있습니다. 어떤 엔티티가 애그리거트 루트이고 그 안에 무엇이 속하는지 적은 표로, 루트는 52개입니다. JPA repository 는 57개라, 다섯은 아직 표에 없습니다.

그렇다고 «DDD 를 적용했다» 고 말하기는 이릅니다. 이 표는 설계도보다는 **표를 만들 때의 코드를 있는 그대로 적은 목록** 에 가깝습니다. 애그리거트가 지켜야 할 불변식을 문장으로 적은 루트는 하나뿐입니다. 다른 루트를 id 가 아니라 객체로 참조하는 곳도 있어서, 앞으로 고칠 것으로 적어 두었습니다.

저는 DDD 의 생각을 믿습니다. 다만 도메인을 충분히 알기 전에 애그리거트와 컨텍스트 경계를 먼저 그으면, 모르는 채로 그은 선이 나중에 발목을 잡는다고 봅니다. 그래서 계층과 방향부터 지키고, 도메인 규칙은 알게 된 만큼만 엔티티로 옮기는 쪽을 골랐습니다. 표를 코드 그대로 적은 것도 같은 생각입니다.

엔티티는 75개입니다. Lombok 으로 setter 를 연 것은 3개이고, 손으로 쓴 `set…` 메서드가 있는 엔티티가 9개입니다(하나는 둘 다 해당합니다). 그 밖에 상태를 바꾸는 곳은 대체로 `update…` · `activate()` 같은 메서드를 거칩니다. 가족(`requestToAddMember` · `confirmToAddMember`), 기기(`activate` · `deactivate`)처럼 행위가 많은 엔티티도 있습니다. 하지만 메서드 이름을 보면 행위의 상당수는 아직 «필드 덮어쓰기» 로 보입니다. 비율을 세어 보지는 않았습니다. 이 차이가 실제 버그가 된 사례도 [②편](../admin-server-architecture-2-what-went-wrong/) 에 있습니다.

## 정리

- 계층은 controller → service → repository → domain 이고, **의존은 아래로만** 갑니다. client 는 service 옆, 오류 코드는 모두가 쓰지만 스스로는 어떤 계층도 부르지 않는 리프에 둡니다.
- 요청 → 서비스 DTO 변환은 **controller 쪽** 이 합니다. 서비스 DTO 가 요청 타입을 받으면 거꾸로 가는 의존이 됩니다.
- usecase 는 도메인 객체로 업무 규칙만 판단하고, repository · 트랜잭션 · 다른 서비스 호출은 service 가 맡습니다. **경계는 정했지만 옛 코드는 아직 다 옮기지 못했습니다.**
- 애그리거트는 코드에 있는 것을 표로 적어 둔 단계입니다. 경계와 불변식은 도메인을 알게 된 만큼 채웁니다.

다음 편에서는 이 규칙이 생기기 전에 거꾸로 가던 의존 19건과, 엔티티가 «부분 수정» 을 몰라서 생긴 버그를 봅니다.

[② 어긋난 의존과 고친 것 →](../admin-server-architecture-2-what-went-wrong/)
