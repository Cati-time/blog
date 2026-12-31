# 바깥으로 부르는 면 — IndexNow

근거: [문서](https://www.indexnow.org/documentation) · [FAQ](https://www.indexnow.org/faq) · [받는 곳](https://www.indexnow.org/searchengines.json)(2026-12-31 에 읽음). 스웨거 없음 — 규약 문서가 정본이다.

`POST https://api.indexnow.org/indexnow` · `Content-Type: application/json; charset=utf-8`

| 칸 | 타입 | 필수 | 뜻 |
| --- | --- | --- | --- |
| `host` | 문자열 | 예 | `cati-time.github.io` |
| `key` | 문자열 | 예 | 키 파일의 이름이자 내용. 규약은 8 ~ 128자이고 우리는 16진수 32자를 쓴다 |
| `keyLocation` | 문자열 | 우리는 예 | 키 파일의 주소. 맨 위가 아닌 `/blog/` 에 두므로 적는다 |
| `urlList` | 문자열 목록 | 예 | 바뀐 글 주소. 한 번에 10,000 개까지 |

| 답 | 뜻 | 우리 처리 |
| --- | --- | --- |
| 200 | 받음 | 성공 |
| 202 | 받음 · 키 확인을 기다림 | 성공 |
| 400 · 403 · 422 · 429 | 꼴이 틀림 · 키가 안 맞음 · 주소가 키 범위 밖 · 너무 잦음 | 실패로 보임 · 배포는 그대로 |

나가는 것은 이미 공개된 글 주소와 공개된 키뿐이다. 받았다는 답이 읽거나 색인한다는 뜻은 아니다. 같은 주소는 5 ~ 10분 뒤에 다시 보낸다(FAQ 안에서 값이 갈린다). 구글은 받는 곳이 아니다.
