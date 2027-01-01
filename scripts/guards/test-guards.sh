#!/usr/bin/env bash
# 가드 짝 시험 — 위반을 일부러 넣으면 실패(1), 대상 0 이면 판정 불가(2)여야 한다.
set -u
cd "$(dirname "$0")/../.."
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
fail=0
expect() { local want=$1; shift; "$@" >/dev/null 2>&1; local got=$?; if [ "$got" != "$want" ]; then echo "짝 시험 실패: $* → rc $got (기대 $want)"; fail=1; else echo "짝 시험 통과: $(basename "$2") rc $got"; fi; }
printf "import X from '../components/Header.astro';\n" > "$tmp/bad.ts"
printf '<a href="/posts/x/">x</a>\n' > "$tmp/bad.astro"
printf "export const ok = 1;\n" > "$tmp/good.ts"
printf "<a href='/posts/x/'>x</a>\n" > "$tmp/bad-single.astro"
printf '<a href={"/posts/x/"}>x</a>\n' > "$tmp/bad-brace.astro"
printf "<img src={'/og.png'} />\n" > "$tmp/bad-brace-single.astro"
printf '<a href={`/tags/${t}/`}>x</a>\n' > "$tmp/bad-tmpl.astro"
printf '<a href="/">home</a>\n' > "$tmp/bad-root.astro"
printf '<img srcset="/a.png 1x" />\n' > "$tmp/bad-srcset.astro"
printf "<a href={ '/x' }>x</a>\n" > "$tmp/bad-brace-space.astro"
printf '<script src="//cdn.example.com/x.js"></script>\n' > "$tmp/good-proto.astro"
printf '<a href={`${import.meta.env.BASE_URL}posts/x/`}>x</a>\n<a href={`${base}/tags/`}>t</a>\n<a href="https://example.com/x">e</a>\n' > "$tmp/good-base.astro"
expect 1 bash scripts/guards/layer.sh "$tmp/bad.ts"
expect 0 bash scripts/guards/layer.sh "$tmp/good.ts"
expect 1 bash scripts/guards/base-url.sh "$tmp/bad.astro"
expect 0 bash scripts/guards/base-url.sh "$tmp/good.ts"
expect 1 bash scripts/guards/base-url.sh "$tmp/bad-single.astro"
expect 1 bash scripts/guards/base-url.sh "$tmp/bad-brace.astro"
expect 1 bash scripts/guards/base-url.sh "$tmp/bad-brace-single.astro"
expect 1 bash scripts/guards/base-url.sh "$tmp/bad-tmpl.astro"
expect 0 bash scripts/guards/base-url.sh "$tmp/good-base.astro"
expect 1 bash scripts/guards/base-url.sh "$tmp/bad-root.astro"
expect 1 bash scripts/guards/base-url.sh "$tmp/bad-srcset.astro"
expect 1 bash scripts/guards/base-url.sh "$tmp/bad-brace-space.astro"
expect 0 bash scripts/guards/base-url.sh "$tmp/good-proto.astro"
# 문서 판별 짝 가드 — 예외 · 대소문자 · 빌드 입력 목록 · 선언 꼴(레드팀 2026-12-22 · LEDGER G-DOCS-GLOB)
expect 1 env DOCSGLOB_TEST_EXCLUDE='' bash scripts/guards/docs-glob.sh docs/a.md src/content/blog/x/index.md
expect 1 env DOCSGLOB_TEST_EXCLUDE='public/*' bash scripts/guards/docs-glob.sh docs/a.md src/content/blog/x/index.md
expect 1 env DOCSGLOB_TEST_EXCLUDE='src/*' bash scripts/guards/docs-glob.sh docs/a.md public/x/notes.md
expect 1 bash scripts/guards/docs-glob.sh docs/a.md SRC/Content/blog/x/README.md
expect 1 env DOCSGLOB_TEST_GLOB='*.md *.json' bash scripts/guards/docs-glob.sh docs/a.md package.json
expect 1 env DOCSGLOB_TEST_GLOB='*.md *.json' bash scripts/guards/docs-glob.sh docs/a.md package-lock.json
expect 0 bash scripts/guards/docs-glob.sh docs/a.md README.md src/content/blog/x/index.md public/x/notes.md
expect 2 bash scripts/guards/docs-glob.sh ''
mkdecl() { printf '%s\n' "$2" > "$tmp/decl-$1.sh"; echo "$tmp/decl-$1.sh"; }
expect 1 env DOCSGLOB_TEST_DECL="$(mkdecl glob "LOCALCI_DOCS_GLOB='*.md *.json'")" bash scripts/guards/docs-glob.sh docs/a.md package.json
expect 2 env DOCSGLOB_TEST_DECL="$(mkdecl dq 'LOCALCI_DOCS_GLOB="*.md *.json"')" bash scripts/guards/docs-glob.sh docs/a.md
expect 2 env DOCSGLOB_TEST_DECL="$(mkdecl cm "LOCALCI_DOCS_GLOB='*.md' # c")" bash scripts/guards/docs-glob.sh docs/a.md
expect 2 env DOCSGLOB_TEST_DECL="$(mkdecl ex "export LOCALCI_DOCS_GLOB='*.md'")" bash scripts/guards/docs-glob.sh docs/a.md
expect 2 env DOCSGLOB_TEST_DECL="$(mkdecl two "LOCALCI_DOCS_EXCLUDE='src/*'
LOCALCI_DOCS_EXCLUDE='public/*'")" bash scripts/guards/docs-glob.sh docs/a.md
expect 2 env DOCSGLOB_TEST_DECL="$(mkdecl tail "LOCALCI_DOCS_EXCLUDE='src/*
public/*' # c")" bash scripts/guards/docs-glob.sh docs/a.md
expect 2 env DOCSGLOB_TEST_DECL="$(mkdecl light "LOCALCI_LIGHT_EXCLUDE='src/*'")" bash scripts/guards/docs-glob.sh docs/a.md
expect 0 env DOCSGLOB_TEST_DECL="$(mkdecl ok "LOCALCI_DOCS_EXCLUDE='src/*

public/*'")" bash scripts/guards/docs-glob.sh docs/a.md src/a.md public/a.md
# 용어 결정 등록 가드 — 임시 저장소에 커밋을 지어 잰다(범위 = 바로 앞 커밋 하나)
wd() { local d="$tmp/wd-$1"; git init -q "$d"; git -C "$d" -c user.name=t -c user.email=t@t commit -q --allow-empty -m base; mkdir -p "$d/src/data" "$d/src/content"; shift; while [ $# -gt 1 ]; do echo x >> "$d/$1"; git -C "$d" add -A; git -C "$d" -c user.name=t -c user.email=t@t commit -q -m "$2"; shift 2; done; echo "$d"; }
d=$(wd bad src/content/a.md 'edit: a 사용자 짚음 — 말 바꿈'); expect 1 bash scripts/guards/wording-decision.sh HEAD~1..HEAD "$d"
d=$(wd bad-trailer src/content/a.md $'edit: a\n\nWording-Decision: user 2026-11-25'); expect 1 bash scripts/guards/wording-decision.sh HEAD~1..HEAD "$d"
d=$(wd good src/content/a.md 'edit: a 용어 결정 반영' src/data/glossary.json 'chore: 용어집 등록'); expect 0 bash scripts/guards/wording-decision.sh HEAD~2..HEAD "$d"
d=$(wd skip src/content/a.md $'edit: a 용어 결정 — 이 글만\n\nGlossary-Skip: 이 글 한 곳만 그대로 두는 결정'); expect 0 bash scripts/guards/wording-decision.sh HEAD~1..HEAD "$d"
d=$(wd plain src/content/a.md 'edit: a 오타'); expect 0 bash scripts/guards/wording-decision.sh HEAD~1..HEAD "$d"
expect 2 bash scripts/guards/wording-decision.sh HEAD..HEAD "$d"
bash scripts/guards/localci-range.test.sh || fail=1   # localci_ci 가 이 묶음의 커밋을 바르게 잡나(T-013856)
# 노출 시험표(scripts/check-seo/SDD.md) — 초안 점검 표본마다 글 x 의 줄이 든 시험표를 심는다. 인자 = 폴더 · 표의 줄(없으면 x 한 줄) · 표 뒤에 올 글
H='| # | 글 | 질문 1 | 질문 2 | 기준값 |'; R='| --- | --- | --- | --- | --- |'; X='| 1 | `x` | 물음 하나 | 물음 둘 | 아래 기록 |'
tbl() { mkdir -p "$1/docs/domain"; printf '%b\n' "# 정의서\n\n## 시험표\n\n설명 \`x\`\n\n$H\n$R\n${2-$X}${3-}" > "$1/docs/domain/search.md"; }
# 사이트 핵심 키워드 건너뜀 표지(R-BLOG-SEO · 법제처 T-003385) — 까닭 있음 = 건너뜀(0) · 까닭 빈 표지 = 경고 → --strict 실패(1)
kw() { local d="$tmp/kw-$1"; mkdir -p "$d/src/content/blog/x"; printf -- "---\ntitle: '아키텍처 계층 이야기'\ndescription: '안드로이드 앱의 계층을 나눈 까닭과 그 결과를 실제 코드와 숫자로 정리한 글입니다.'\ntags: ['android']\n---\n%s\n\n## 한 줄로\n\n계층을 나눴다.\n" "$2" > "$d/src/content/blog/x/index.md"; tbl "$d"; echo "$d"; }
root=$PWD
seo_in() ( cd "$1" && node "$root/scripts/check-seo.mjs" x --strict )
d=$(kw skip '<!-- site-keyword-skip: 주제가 안드로이드 계층이라 무관 -->'); expect 0 seo_in "$d"
d=$(kw empty '<!-- site-keyword-skip: -->'); expect 1 seo_in "$d"
# 받은 문서(R-BLOG-VERBATIM · T-013859) — 본문과 제목을 고쳐야 풀리는 경고만 건너뛰고 무엇을 건너뛰었는지 적는다. 인자 = 이름 · 제목 · 본문 · 태그
rv() { local d="$tmp/rv-$1"; mkdir -p "$d/src/content/blog/x"; printf -- "---\ntitle: '%s'\ndescription: '안드로이드 앱의 계층을 나눈 까닭과 그 결과를 실제 코드와 숫자로 정리한 글입니다.'\ntags: [%s]\n---\n%b\n" "$2" "${4-'android'}" "$3" > "$d/src/content/blog/x/index.md"; tbl "$d"; echo "$d"; }
says() { local out rc; out=$(seo_in "$2"); rc=$?; grep -qF -- "$1" <<< "$out" || return 9; return $rc; }   # 출력에 그 글이 없으면 9
t='아키텍처 계층 이야기'; long=$(printf '긴 제목 %.0s' {1..13}); m='<!-- site-keyword-skip: 받은 문서 — 본문 그대로 -->\n\n'; b='## 배경\n\n계층을 나눴다.'
expect 0 says '건너뜀 x: 받은 문서 — 본문 그대로 — 요약 절 없음 · 제목 · 설명에 핵심 키워드 없음 · 앞부분에 핵심 키워드 없음' "$(rv sum "$t" "$m$b")"
expect 0 says '제목 65자' "$(rv long "$long" "$m$b")"
expect 0 says '제목에 «하네스» 되풀이' "$(rv twice '하네스 이야기 하네스' "$m$b")"
expect 1 says '요약 절 없음(AI' "$(rv none "$t" "$b")"                                                             # 직접 쓴 글
expect 1 says '요약 절 없음(AI' "$(rv other "$t" "<!-- site-keyword-skip: 주제가 무관 -->\n\n$b")"                     # 까닭이 다름
expect 1 says '요약 절 없음(AI' "$(rv not "$t" "<!-- site-keyword-skip: 받은 문서가 아님 -->\n\n$b")"
for why in '받은 문서 아님' '받은 문서: 아님' '직접 씀, 받은 문서 아님' '받은 문서 변환기를 설명하는 글'; do expect 1 says '요약 절 없음(AI' "$(rv why "$t" "<!-- site-keyword-skip: $why -->\\n\\n$b")"; done
for at in "\`\`\`html\\n$m\`\`\`\\n\\n$b" "    $m$b" "> $m$b" "$b\\n\\n$m" "글 \`$m\` 끝\\n\\n$b" "$b\\n\\n---\\n$m"; do expect 1 says '요약 절 없음(AI' "$(rv at "$t" "$at")"; done   # 본문 첫 줄이 아니면 받은 문서가 아니다
expect 0 says '건너뜀 x: `map` 함수만 다룸' "$(rv tick "$t" "<!-- site-keyword-skip: \`map\` 함수만 다룸 -->\\n\\n## 한 줄로\\n\\n나눴다.")"   # 다른 까닭은 전과 같다
expect 0 says '요약 절 없음' "$(rv bare "$t" "\\n<!-- site-keyword-skip: 받은 문서 -->\\n\\n$b")"
expect 1 says '깨진 글 링크' "$(rv link "$t" "$m$b [n](../none/)")"                                                  # 오류는 그대로 막는다
expect 1 says '태그 없음' "$(rv tag "$t" "$m$b" '')"                                                                  # frontmatter 는 고칠 수 있다
desc() { local d; d=$(rv "$1" "$t" "$m$b"); sed -i.bak "s/^description: .*/description: '$2'/" "$d/src/content/blog/x/index.md"; echo "$d"; }
expect 1 says '설명 5자' "$(desc short '짧은 설명')"
expect 1 says '설명 17' "$(desc wide "$(printf '긴 설명 %.0s' {1..35})")"
expect 1 says '키워드 채우기(3번 넘음)' "$(desc stuff '하네스 하네스 하네스 하네스 이야기를 실제 코드와 숫자로 정리한 글입니다. 읽는 데 오 분 걸립니다.')"
expect 1 says '짧거나 빈 이미지 alt' "$(rv alt "$t" "$m$b ![a](./b.png)")"
# 시험표의 글 줄(T-014289 · scripts/check-seo/BDD.md S1 ~ S12) — 글은 다른 점검을 모두 지나가고 시험표만 다르다. ex = 이름 · 표의 줄 · 표 뒤의 글
loose() { local out rc; out=$(cd "$2" && node "$root/scripts/check-seo.mjs" x); rc=$?; grep -qF -- "$1" <<< "$out" || return 9; return $rc; }   # --strict 없이
ex() { local d; d=$(rv "ex-$1" "$t" "$m$b"); tbl "$d" "${@:2}"; echo "$d"; }
Y='| 7 | `xy` | 물음 하나 | 물음 둘 | 아래 기록 |'; no='경고 x: 시험표에 줄이 없음'
expect 0 says '오류 0 · 경고 0' "$(ex ok "$X")"
d=$(ex none "$Y"); expect 1 says "$no — docs/domain/search.md 9번째 줄 아래에 넣고 질문을 채움: | 8 | \`x\` | <질문 1> | <질문 2> | 아래 기록 |" "$d"; expect 0 loose "$no" "$d"   # 받은 문서도 막는다(rv 표지)
put=$(seo_in "$d" | sed -n 's/.*질문을 채움: //p')   # 안내가 낸 줄을 그대로 넣으면 막히고, 질문을 채우면 지나간다
expect 1 says '질문 1 · 질문 2 칸이 비어 있음 — docs/domain/search.md 10번째 줄' "$(ex paste "$Y\n$put")"
expect 0 says '오류 0 · 경고 0' "$(ex fill "$Y\n$(sed 's/<질문 1>/물음 하나/; s/<질문 2>/List<T> 를 왜 쓰나/' <<< "$put")")"
for q in '' '—' '-' '없음' '미정' 'TODO' 'tbd' '<독자 질문>'; do expect 1 says '시험표의 질문 1 칸이' "$(ex q1 "| 1 | \`x\` | $q | 물음 | 아래 기록 |")"; expect 1 says '시험표의 질문 2 칸이' "$(ex q2 "| 1 | \`x\` | 물음 | $q | 아래 기록 |")"; done
expect 1 says '칸이 4개(머리 줄은 5개)' "$(ex short '| 1 | `x` | 물음 하나 | 아래 기록 |')"
expect 1 says '시험표에 줄이 2개 — docs/domain/search.md 9 · 10번째 줄' "$(ex dup "$X\n$X")"
expect 1 says "$no — docs/domain/search.md 9번째 줄 아래에 넣고" "$(ex other "$Y" '\n\n### 새 글의 기록\n\n| 글 | 날 | 값 | 값 |\n| --- | --- | --- | --- |\n| `x` | 가 | 나 | 다 |\n| 1 | `x` | 물음 | 물음 | 값 |')"   # 아래의 다른 표
expect 1 says "$no — docs/domain/search.md 11번째 줄이 표에서 떨어져 있어 9번째 줄에 이어 붙임" "$(ex after "$Y" "\\n\\n$X")"                                                            # 표가 끝난 뒤
expect 1 says "$no" "$(ex cell '| 7 | `xy` | `x` | `x` | `x` |')"                                             # 다른 칸에만
expect 0 says '오류 0 · 경고 0' "$(ex pipe '| 1 | `x` | 가 \\| 나 | 물음 둘 | 아래 기록 |')"                          # 질문 안의 \|
d=$(ex crlf "$X"); perl -pi -e 's/\n/\r\n/' "$d/docs/domain/search.md"; expect 0 says '오류 0 · 경고 0' "$d"
expect 1 says '칸이 6개(머리 줄은 5개)' "$(ex long "$X 덤 |")"
expect 0 says '오류 0 · 경고 0' "$(ex bare '| 1 | x | 없음을 어떻게 다루나 | TODO 를 줄이는 방법 | 아래 기록 |')"     # 백틱 없는 슬러그 · 빈 말이 든 진짜 질문
d=$(ex wide "$Y 덤 |"); perl -pi -e 's/^(\| #.*)/$1 덤 |/; s/^(\| ---.*)/$1 --- |/' "$d/docs/domain/search.md"; put=$(seo_in "$d" | sed -n 's/.*질문을 채움: //p'); sed 's/<질문 [12]>/물음/g' <<< "$put" >> "$d/docs/domain/search.md"; expect 0 says '오류 0 · 경고 0' "$d"   # 칸이 는 표에도 안내 줄이 맞는다
lost='오류 docs/domain/search.md: 시험표를 못 찾음'
d=$(ex file "$X"); mv "$d/docs" "$d/docs-old"; expect 1 says "$lost" "$d"; expect 1 loose "$lost" "$d"
d=$(ex sect "$X"); sed -i.bak 's/^## 시험표$/## 노출표/' "$d/docs/domain/search.md"; expect 1 loose "$lost" "$d"
d=$(ex head "$X"); sed -i.bak 's/| 질문 1 |/| 물음 |/' "$d/docs/domain/search.md"; expect 1 loose "$lost" "$d"
d=$(ex head2 "$X"); sed -i.bak 's/| 질문 2 |/| 물음 |/' "$d/docs/domain/search.md"; expect 1 loose "$lost" "$d"
d=$(ex later "$X"); perl -0pi -e 's/설명 `x`/## 다음 절/' "$d/docs/domain/search.md"; expect 1 loose "$lost" "$d"   # 표가 다음 절에 있음
d=$(ex two "$Y"); cp -R "$d/src/content/blog/x" "$d/src/content/blog/y"; expect 0 test "$(cd "$d" && node "$root/scripts/check-seo.mjs" x y --strict | grep -c '시험표에 줄이 없음')" = 2
# 코드 예시(T-013909) — 코드 안의 링크 · 그림 · 낱말은 지나가고, 코드가 아닌 자리의 같은 글은 막는다. X = 예시가 들어갈 자리
wo() { local out rc; mkdir -p "$1/scripts"; : > "$1/scripts/make-charts.mjs"; out=$(cd "$1" && node "$root/scripts/check-wording.mjs" x --strict); rc=$?; [ $rc = 1 ] && ! grep -qF '«키운' <<< "$out" && return 9; return $rc; }
code() { local d; d=$(rv link "$t" "$m${2//X/[n](../none/)}"); expect "$1" says "$3" "$d"; d=$(rv img "$t" "$m${2//X/![a](./b.png)}"); expect "$1" says "$4" "$d"; d=$(rv word "$t" "$m${2//X/이 함수가 상태를 키운다}"); expect "$1" wo "$d"; }
f='```'
for at in "$f\nX\n$f" "~~~md\nX\n~~~" "글\n\n    X" "글\n\n\tX" "글\n\n    a\n\n    X" "가 \`X\` 나" "- a\n\n  $f\n  X\n  $f" "- a\n\n      X" "- a\n\n글\n\n    X" "> 글\n>\n>     X" "글\n\n    a\n    X" "글\n\n    - X" "### 제목\n    X" "$f\na\n$f\n    X" "<div>\n\n    X\n\n</div>"; do code 0 "$at" '오류 0' '경고 0'; done
for at in "X" "글\n    X" "글\n\n   X" "- a\n\n    X" "- a\n이어진 줄\n\n    X" "1. a\n\n    X" "-\ta\n\n      X" "> - a\n>\n>     X" "글[^1]\n\n[^1]: 각주\n\n    X" "글\n\n    a\nX" "글\n\n    a\n\nX" "> 글\n>\n> \tX" "- a\n\n  \tX" "글\n\u00a0\n    X" "-\n  a\n\n    X" "<!--\n$f\n-->\n\nX" "<pre>\n$f\n</pre>\n\nX" "<!--\n\n    X\n-->" "<div>\n>\n    X\n</div>" "[^1]: <!--\n\n        X"; do code 1 "$at" '깨진 글 링크' '짧거나 빈 이미지 alt'; done
d=$(rv fm "$t" "${m}이 함수가 상태를 키운다 [n](../none/)"); sed -i.bak $'2i\\\nd: |\\\n  ```\\\n' "$d/src/content/blog/x/index.md"; expect 1 says '깨진 글 링크' "$d"; expect 1 wo "$d"      # 머리의 펜스는 본문을 가리지 않는다
said() { local out; out=$(wo_out "$2"); grep -qF -- "$1" <<< "$out"; }
wo_out() { mkdir -p "$1/scripts"; : > "$1/scripts/make-charts.mjs"; (cd "$1" && node "$root/scripts/check-wording.mjs" x --strict); }
expect 0 said '[ai-count]' "$(rv cnt "$t" "${m}이 방식\`x\`은 둘입니다.")"                                                   # 인라인 코드에 붙여 쓴 말도 본다
expect 0 said '[version]' "$(rv ver "$t" "${m}새\`v2\`판을 냈습니다.")"
expect 0 said '[ai-E2]' "$(rv e2 "$t" "${m}가를 봅니다. 나를 봅니다. 다를 봅니다.\n$f\n# c\n$f\n라를 봅니다. 마를 봅니다.")"            # 코드 줄은 문단 흐름을 끊지 않는다
# AI 용 원문의 링크(check-seo --raw-links · src/lib/SDD.md D11) — 인자 = 이름 · 글 x 의 원문 · llms-full 의 본문 · 글 x 의 HTML
rl() { local d="$tmp/rl-$1"; mkdir -p "$d/posts/x" "$d/posts/한글" "$d/tags/a"; touch "$d/index.html" "$d/posts/한글/index.html" "$d/tags/a/index.html"; printf '%b\n' "$2" > "$d/posts/x.md"; printf '%b\n' "${3:-$ok}" > "$d/llms-full.txt"; printf '%s\n' "${4:-}" > "$d/posts/x/index.html"; echo "$d"; }
# 깨진 표본은 오류가 꼭 하나여야 1 이다 — 다른 까닭으로 빨간 것을 잡았다고 세지 않는다
raw() { local out rc; out=$(node scripts/check-seo.mjs --raw-links "$1"); rc=$?; [ $rc = 1 ] && [ "$(grep -c '^  오류 ' <<< "$out")" != 1 ] && return 9; return $rc; }
u=$(node -e "import('./site.config.mjs').then(({ SITE: s }) => console.log(s.url + s.base.replace(/\/\$/, '')))"); ok="[x]($u/posts/x/)"; f='```'; n='[n](../n/)'
expect 0 raw "$(rl good "$ok [한글]($u/posts/한글/#절 \"제목\") [홈]($u) [밖](https://example.com/n/) ![a [b] c](./n.svg) \`$n\`\n\n$f\n$n\n$f")"
expect 0 raw "$(rl codes "$ok\n\n~~~\n$n\n~~~\n\n\`\`\`\`\n$f\n$n\n\`\`\`\`\n\n> $f\n> $n\n> $f\n\n- $f\n  $n\n  $f\n\n$f\n> $f\n$n\n$f\n\n$f\n    $f\n$n\n$f\n\n$f\n$f js\n$n\n$f\n\n- a\n\n글\n$f\n$n\n$f")"   # 코드로 가려야 하는 꼴
expect 1 raw "$(rl rel "$ok [n](../x/)")"                                     # 원문 .md 의 상대 링크(이 고장)
expect 1 raw "$(rl full "$ok" "$ok [n](../x/)")"                              # llms-full 에서만 — /blog 밖으로 풀린다
expect 1 raw "$(rl gone "$ok [n]($u/posts/n/)")"                              # 없는 글
expect 1 raw "$(rl case "$ok [n]($u/posts/X/)")"                              # 대소문자가 다름
expect 1 raw "$(rl nfd "$ok [n]($u/posts/$(node -e 'process.stdout.write("한글".normalize("NFD"))')/)")"   # 자모가 풀린 한글
expect 1 raw "$(rl dir "$ok [n]($u/tags)")"                                   # index.html 없는 폴더
expect 1 raw "$(rl http "$ok [n](http://${u#https://}/posts/n/)")"            # http 로 적은 우리 주소
expect 1 raw "$(rl pct "$ok [n]($u/posts/%E0%A4%A/)")"                        # 풀 수 없는 %
expect 1 raw "$(rl angle "$ok [n](<../n/>)")"
expect 1 raw "$(rl sp "$ok [n]( ../n/)")"
expect 1 raw "$(rl paren "$ok [n]($u/posts/x/(n))")"
expect 1 raw "$(rl bang "$ok \\\\\\\\![n](../n/)")"                               # \! 뒤는 그림이 아니라 링크
expect 1 raw "$(rl esc "$ok \\\\\\\\\`$n\\\\\\\\\`")"                                 # \` 는 코드가 아님
expect 0 raw "$(rl block "$ok\n\n글\n\n    $n")"                                    # 들여쓴 코드 안의 예시는 링크가 아님
expect 1 raw "$(rl info "$ok\n\n$f a \`b\`\n$n")"                              # 뒤에 백틱이 있는 ``` 는 펜스가 아님
expect 1 raw "$(rl tick "$ok\n\n가 \` 나\n\n$n \` 다")"                          # 짝 없는 백틱이 다음 문단의 백틱과 짝이 되지 않음
expect 1 raw "$(rl indent "$ok\n\n글\n    $f\n$n")"                            # 네 칸 들여쓴 ``` 는 펜스가 아님
expect 1 raw "$(rl quote "$ok\n\n> $f\n> 코드\n\n$n")"                         # 인용이 끝나면 코드도 끝
expect 1 raw "$(rl list "$ok\n\n- $f\n  a\n\n글\n\n$n")"                        # 목록이 끝나면 코드도 끝
expect 1 raw "$(rl yaml "$ok" "$ok\n$f\n---\n\n# 주석\n$f\n$n")"               # 코드 안 --- 는 글 경계가 아님
expect 1 raw "$(rl open "$ok" "# 가\n\n$ok\n\n$f\n\n---\n\n# 나\n\n> 설명\n\n- 주소: u\n\n$n")"   # 앞 글의 안 닫힌 코드
expect 1 raw "$(rl anchor '[절](#a)')"                                        # .md 에서 센 링크 0
expect 1 raw "$(rl nofull "$ok" '글')"                                        # llms-full 에서 센 링크 0
expect 1 raw "$(rl page "$ok\n\n\`가\n나\` $n \`다" "" '<a href="../x/">x</a><a href="../n/">n</a>')"   # 코드로 잘못 가려 빠진 링크 — 글 페이지의 수가 더 많다
expect 2 raw "$tmp/rl-none"
d=$(kw noexp ''); cp -R "$(rl noexp "$ok")" "$d/dist"; tbl "$d" ''; expect 0 test "$(cd "$d" && node "$root/scripts/check-seo.mjs" 2>&1 | grep -oE '시험표|^check-seo: 발행 글')" = 'check-seo: 발행 글'   # 전체 점검은 시험표를 안 본다(BDD S13)
# 게이트가 부르는 전체 점검에서도 그 항목이 돈다 — 다른 오류가 섞이므로 끝값이 아니라 글로 본다
whole() { ( cd "$1" && node "$root/scripts/check-seo.mjs" | grep -q '원문 링크가 없는 주소로 감 ../n/' ); }
d=$(kw raw ''); cp -R "$(rl whole "$ok $n")" "$d/dist"; expect 0 whole "$d"
# 첫 화면의 글 링크(src/components/SDD.md D6) — 인자 = 이름 · 첫 화면 HTML · 글 x 의 초안 여부. 전체 점검이라 다른 오류가 섞이므로 «첫 화면» 오류만 남겨 견준다
hl() { local d; d=$(kw "home-$1" ''); cp -R "$(rl "home-$1" "$ok")" "$d/dist"; touch "$d/dist/posts/index.html"; printf '%s\n' "$2" > "$d/dist/index.html"; [ "${3:-}" = draft ] && perl -pi -e 's/^tags:/draft: true\ntags:/' "$d/src/content/blog/x/index.md"; ( cd "$d" && node "$root/scripts/check-seo.mjs" | sed -n -e '/첫 화면/s/^  오류 //p' -e 's/^check-seo: 발행 글.*/끝/p' ); }
b=$(node -e "import('./site.config.mjs').then(({ SITE: s }) => console.log(s.base.replace(/\/\$/, '')))"); a="<a class=\"t\" href=\"$b/posts/x/\">x</a>"
expect 0 test "$(hl good "$a <a href=\"$b/posts/\">전체</a> <a href=\"$b/posts/x.md\">원문</a>")" = 끝
expect 0 test "$(hl none "<a href=\"$b/posts/\">전체</a> <link href=\"$b/posts/x/\">" | tr '\n' '|')" = "x: 첫 화면의 글 링크가 0개(1개여야 함)|끝|"
expect 0 test "$(hl twice "$a $a" | tr '\n' '|')" = "x: 첫 화면의 글 링크가 2개(1개여야 함)|끝|"
# 없는 주소로 가는 링크 — 전체 주소 · 상대 주소 · 끝 빗금 없음 · 더 깊은 주소 · /blog 밖 · 대소문자 · index.html 없는 폴더
n_gone=0; for h in "$b/posts/y/" "$u/posts/y/" posts/y/ "$b/posts/y" "$b/posts/x/y/" /posts/x/ "$b/posts/X/" "$b/tags/"; do expect 0 test "$(hl "gone-$((++n_gone))" "$a <a href=\"$h\">y</a>" | tr '\n' '|')" = "site: 첫 화면의 링크가 없는 주소로 감 $h|끝|"; done
expect 0 test "$(hl hash "<a href=\"$b/posts/x/#절\">x</a> <a href=\"https://example.com$b/posts/x/\">밖</a>")" = 끝
expect 0 test "$(hl comment "<!-- $a -->" | tr '\n' '|')" = "x: 첫 화면의 글 링크가 0개(1개여야 함)|끝|"
expect 0 test "$(hl draft "$a" draft | tr '\n' '|')" = "site: 첫 화면과 견줄 공개한 글이 없음|끝|"
expect 0 test "$(hl draft-none "" draft | tr '\n' '|')" = "site: 첫 화면과 견줄 공개한 글이 없음|끝|"
# 사이트맵의 첫 화면 · 전체 글 목록의 수정일 = 가장 늦은 글 날짜(D5) — 글 x 는 고친 날 12-29 · 글 w 는 12-10 · 글 z 는 12-30 초안. «수정일» 오류만 센다
sm() { local d; d=$(kw "sm-$1" ''); perl -pi -e "s/^tags:/pubDate: '2026-12-01'\nupdatedDate: '2026-12-29'\ntags:/" "$d/src/content/blog/x/index.md"; mkdir "$d/src/content/blog/w" "$d/src/content/blog/z"; printf -- "---\ntitle: 'w'\npubDate: '2026-12-10'\n---\n" > "$d/src/content/blog/w/index.md"; printf -- "---\ntitle: 'z'\npubDate: '2026-12-30'\ndraft: true\n---\n" > "$d/src/content/blog/z/index.md"; cp -R "$(rl "sm-$1" "$ok")" "$d/dist"; printf '%s' "$2" > "$d/dist/sitemap-0.xml"; ( cd "$d" && node "$root/scripts/check-seo.mjs" | grep -c '수정일이' ); }
lm() { printf '<url><loc>%s%s</loc>%s</url>' "$u" "$1" "${2:+<lastmod>$2T00:00:00.000Z</lastmod>}"; }; t=2026-12-29
expect 0 test "$(sm good "$(lm / $t)$(lm /posts/ $t)")" = 0
expect 0 test "$(sm home "$(lm /)$(lm /posts/ $t)")" = 1
expect 0 test "$(sm list "$(lm / $t)$(lm /posts/)$(lm /posts/x/ $t)")" = 1
expect 0 test "$(sm old "$(lm / 2026-12-01)$(lm /posts/ 2026-12-01)")" = 2
expect 0 test "$(sm new "$(lm / 2026-12-30)$(lm /posts/ 2026-12-30)")" = 2
# 배포 뒤 검색엔진 알림(scripts/indexnow/SDD.md D10) — 이 기계 안의 임시 서버만 쓴다
expect 0 node --test --test-reporter=dot scripts/indexnow/submit.test.mjs
# 문장 검수 세 회차 가드(WORKFLOW 칸 2-1 · ADR-0007) — 임시 저장소에 글 x 와 커밋을 지어 잰다. 인자 = 커밋 제목들(시각은 하나씩 늘어남)
rr_c() { local t="2026-01-01T00:00:$(printf %02d "$n") +0000"; GIT_AUTHOR_DATE="$t" GIT_COMMITTER_DATE="$t" git -C "$d" -c user.name=t -c user.email=t@t commit -q --allow-empty -m "$1"; }
rr_r() { rr_c "$1"$'\n\n'"Review-Read: x ${3:-$(git -C "$d" rev-parse HEAD:src/content/blog/x/index.md)} $2"; }   # 표지 + 읽은 자취
rr_w() { mkdir -p "$d/src/content/blog/x"; printf -- "---\ntitle: 'x'\ndraft: %s\n---\n%b" "$1" "$2" > "$d/src/content/blog/x/index.md"; git -C "$d" add -A; }
rr() { d="$tmp/rr-$1"; shift; n=0; git init -q "$d"; rr_c base; rr_w true '첫 줄\n'; for m in "$@"; do n=$((n+1)); rr_c "$m"; done; b=$(git -C "$d" rev-list --max-parents=0 HEAD); }
r1a='edit: x 검수 1/3 용어 — 고친 문장 3'; r1b='edit: x 검수 1/3 사람답게 — 고친 문장 2'; r2a='edit: x 검수 2/3 용어 — 고친 문장 0'; r2b='edit: x 검수 2/3 사람답게 — 고친 문장 1'; r3a='edit: x 검수 3/3 용어 — 고친 문장 0'; r3b='edit: x 검수 3/3 사람답게 — 고친 문장 0'
g=scripts/guards/review-rounds.mjs
rr none 'post: x 초안'; expect 1 node $g "$b..HEAD" "$d"
rr_six() { local i=0 m; for m in "$@"; do i=$((i+1)); n=$((n+1)); rr_w true "첫 줄\n$i\n"; rr_r "$m" "${same:-a$i}" "${blob:-}"; done; }
rr empty-six 'post: x 초안' "$r1a" "$r1b" "$r2a" "$r2b" "$r3a" "$r3b"; expect 1 node $g "$b..HEAD" "$d"   # Review-Read 없는 빈 커밋 여섯
rr blob 'post: x 초안'; blob=0123456789 rr_six "$r1a" "$r1b" "$r2a" "$r2b" "$r3a" "$r3b"; expect 1 node $g "$b..HEAD" "$d"
rr same-id 'post: x 초안'; same=a1 rr_six "$r1a" "$r1b" "$r2a" "$r2b" "$r3a" "$r3b"; expect 1 node $g "$b..HEAD" "$d"
rr full 'post: x 초안'; rr_six "$r1a" "$r1b" "$r2a" "$r2b" "$r3a" "$r3b"; expect 0 node $g "$b..HEAD" "$d"
p=$(git -C "$d" rev-parse HEAD); n=20; rr_w false '첫 줄\n'; rr_c 'post: x 발행'; expect 0 node $g "$p..HEAD" "$d"   # 발행 — 앞 착지의 표지를 이력에서 찾는다
rr no-count 'post: x 초안'; rr_six "$r1a" 'edit: x 검수 1/3 사람답게' "$r2a" "$r2b" "$r3a" "$r3b"; expect 1 node $g "$b..HEAD" "$d"
rr five 'post: x 초안'; rr_six "$r1a" "$r1b" "$r2a" "$r2b" "$r3a"; expect 1 node $g "$b..HEAD" "$d"
rr swap 'post: x 초안'; rr_six "$r1a" "$r2a" "$r3a" "$r1b" "$r2b" "$r3b"; expect 1 node $g "$b..HEAD" "$d"
rr other 'post: x 초안' "${r1a/x /x-2 }" "${r1b/x /x-2 }" "${r2a/x /x-2 }" "${r2b/x /x-2 }" "${r3a/x /x-2 }" "${r3b/x /x-2 }"; expect 1 node $g "$b..HEAD" "$d"
rr skip $'post: x 작성 중\n\nReview-Skip: x 6 관문 전 작성 중'; expect 0 node $g "$b..HEAD" "$d"
p=$(git -C "$d" rev-parse HEAD); n=20; rr_w false '첫 줄\n'; rr_c 'post: x 발행'; expect 1 node $g "$p..HEAD" "$d"   # 작성 중 건너뜀은 발행을 면하지 않는다
rr_pub() { d="$tmp/rr-$1"; n=0; git init -q "$d"; rr_c base; b=$(git -C "$d" rev-parse HEAD); rr_w false '첫 줄\n'; n=1; rr_c $'post: x 발행\n\n'"Review-Skip: x $2"; }
rr_pub pub-wip '작성 중'; expect 1 node $g "$b..HEAD" "$d"   # 한 착지 발행 — 작성 중은 안 받음
rr_pub pub-doc '받은 문서 그대로 옮김'; expect 0 node $g "$b..HEAD" "$d"
rr skip-empty $'post: x\n\nReview-Skip: x '; expect 1 node $g "$b..HEAD" "$d"
rr drop "$r1a"; p=$(git -C "$d" rev-parse HEAD); n=20; rr_w true ''; rr_c 'edit: x 사실 뺌'; expect 0 node $g "$p..HEAD" "$d"
rr same-time 'post: x 초안'; i=0; for m in "$r1a" "$r1b" "$r2a" "$r2b" "$r3a" "$r3b"; do i=$((i+1)); rr_r "$m" "a$i"; done; expect 1 node $g "$b..HEAD" "$d"
expect 2 node $g HEAD..HEAD "$d"
# 그림 겹침 가드(LEDGER G-SVG-OVERLAP · ADR-0012) — 빨강 표본 = where-to-cut 그림 ① 고치기 전(f1a59c3) · 초록 = 지금 · 짓는 표본 여덟
g=scripts/guards/svg-overlap.mjs
git show f1a59c3:src/content/blog/where-to-cut/scattered.svg > "$tmp/svg-old.svg" 2>/dev/null
expect 1 node $g "$tmp/svg-old.svg"
expect 0 node $g src/content/blog/where-to-cut/scattered.svg
svg() { printf '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200"><defs><marker id="a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z"/></marker></defs><rect x="100" y="50" width="100" height="60" fill="none" stroke="#000" stroke-width="1.5"/>%s</svg>\n' "$2" > "$tmp/svg-$1.svg"; echo "$tmp/svg-$1.svg"; }
expect 0 node $g "$(svg stem '<line x1="200" y1="80" x2="260" y2="80" stroke="#000" stroke-width="1.5"/>')"                               # 줄기가 상자 변에서 나감
expect 0 node $g "$(svg touch '<line x1="20" y1="80" x2="97.7" y2="80" stroke="#000" stroke-width="1.5" marker-end="url(#a)"/>')"       # 머리 끝이 테두리 바깥에 맞닿음
expect 0 node $g "$(svg apart '<line x1="20" y1="80" x2="94" y2="80" stroke="#000" stroke-width="1.5" marker-end="url(#a)"/>')"          # 떨어짐
expect 1 node $g "$(svg head '<line x1="20" y1="80" x2="102" y2="80" stroke="#000" stroke-width="1.5" marker-end="url(#a)"/>')"          # 머리가 테두리를 건넘
expect 1 node $g "$(svg back '<line x1="201" y1="80" x2="209" y2="80" stroke="#000" stroke-width="1.5" marker-end="url(#a)"/>')"         # 짧은 화살표 머리 뒤가 출발 상자 테두리를 건넘
expect 1 node $g "$(svg start '<line x1="198" y1="80" x2="260" y2="80" stroke="#000" stroke-width="1.5" marker-start="url(#a)"/>')" # marker-start 도 잰다
expect 1 node $g "$(svg crossing '<line x1="150" y1="20" x2="150" y2="180" stroke="#000" stroke-width="1.5"/>')"                          # 글자 칸을 세로로 꿰뚫음(묶음 상자 가로지름은 group 표본)
expect 1 node $g "$(svg parallel '<path d="M80,40 V52 H198" fill="none" stroke="#000" stroke-width="1.5"/>')"                           # 테두리에 나란히 붙어 달림
expect 1 node $g "$(svg boxes '<rect x="190" y="60" width="50" height="30" fill="none" stroke="#000" stroke-width="1.5"/>')"              # 상자끼리 엇갈림
expect 1 node $g "$(svg nomark '<line x1="20" y1="80" x2="60" y2="80" stroke="#000" marker-end="url(#zz)"/>')"                         # 없는 머리
expect 1 node $g "$(svg deep '<line x1="20" y1="80" x2="150" y2="80" stroke="#000" stroke-width="1.5" marker-end="url(#a)"/>')"           # 화살표가 글자 칸 안 깊이 박힘
expect 1 node $g "$(svg through '<line x1="20" y1="80" x2="280" y2="80" stroke="#000" stroke-width="1.5" marker-end="url(#a)"/>')"       # 글자 칸을 꿰뚫음
expect 0 node $g "$(svg leave '<line x1="150" y1="80" x2="150" y2="140" stroke="#000" stroke-width="1.5" marker-end="url(#a)"/>')"      # 칸 안에서 나가는 화살표(six-steps 꼴)
expect 0 node $g "$(svg group '<rect x="120" y="65" width="40" height="30" fill="none" stroke="#000" stroke-width="1"/><line x1="20" y1="58" x2="280" y2="58" stroke="#000" stroke-width="1.5"/>')"   # 묶음 상자(칸을 품음)는 가로질러도 됨
expect 0 node $g "$(svg white '<path d="M80,40 V52 H198" fill="none" stroke="#ffffff" stroke-width="2"/>')"                           # 흰 선 = 테두리 지우개
expect 1 node $g "$(svg run25 '<path d="M100,40 V51.5 H125" fill="none" stroke="#000" stroke-width="1.5"/>')"                         # 나란 25px
expect 0 node $g "$(svg run16 '<path d="M100,40 V51.5 H116" fill="none" stroke="#000" stroke-width="1.5"/>')"                         # 나란 16px(RUN 20 아래)
expect 1 node $g "$(svg gap1 '<rect x="202" y="50" width="40" height="60" fill="none" stroke="#000" stroke-width="1.5"/>')"             # 상자 테두리 0.5px 떨어짐(GAP 1 안)
expect 1 node $g "$(svg curve '<path d="M20,10 Q80,10 102,80" fill="none" stroke="#000" stroke-width="1.5" marker-end="url(#a)"/>')"   # 곡선 끝 머리
expect 1 node $g "$(svg bulge '<path d="M20,60 C150,60 150,100 20,100" fill="none" stroke="#000" stroke-width="1.5"/>')"                # 곡선이 글자 칸 안으로 불룩 들어감(끝점은 둘 다 밖)
expect 1 node $g "$(svg poly '<polyline points="20,10 20,80 102,80" fill="none" stroke="#000" stroke-width="1.5" marker-end="url(#a)"/>')" # polyline 머리
expect 1 node $g "$(svg subs '<path d="M10,10 L40,10 M20,80 L102,80" fill="none" stroke="#000" stroke-width="1.5" marker-end="url(#a)"/>')" # 둘째 하위 경로 끝 머리
expect 1 node $g "$(svg zero '<path d="M20,80 H102 L102,80" fill="none" stroke="#000" stroke-width="1.5" marker-end="url(#a)"/>')"     # 0 길이 마지막 마디
expect 2 node $g "$(svg style '<line x1="20" y1="80" x2="102" y2="80" style="stroke:#000" marker-end="url(#a)"/>')"                    # 못 읽는 꼴 — style
expect 2 node $g "$(svg gstroke '<g stroke="#000"><line x1="20" y1="80" x2="102" y2="80"/></g>')"                                       # 못 읽는 꼴 — <g> 상속
expect 2 node $g "$(svg quote "<line x1='20' y1='80' x2='102' y2='80' stroke='#000'/>")"                                               # 못 읽는 꼴 — 작은따옴표
expect 0 node $g "$(svg comment '<!-- <line x1="20" y1="80" x2="102" y2="80" stroke="#000" marker-end="url(#a)"/> -->')"               # 주석 안 선
# --changed: 더한 그림 · 이름 바꾼 그림 · 대문자 확장자(임시 저장소)
sr="$tmp/svg-repo"; git init -q "$sr"; git -C "$sr" -c user.name=t -c user.email=t@t commit -q --allow-empty -m base; sb=$(git -C "$sr" rev-parse HEAD)
cp "$tmp/svg-head.svg" "$sr/새 그림.svg"; git -C "$sr" add -A; git -C "$sr" -c user.name=t -c user.email=t@t commit -q -m add
expect 1 node $g --changed "$sb..HEAD" "$sr"
sb=$(git -C "$sr" rev-parse HEAD); git -C "$sr" mv "새 그림.svg" "옮긴 그림.SVG"; git -C "$sr" -c user.name=t -c user.email=t@t commit -q -m mv
expect 1 node $g --changed "$sb..HEAD" "$sr"
expect 1 node $g --changed f1a59c3^..f1a59c3
expect 0 node $g --changed HEAD..HEAD
expect 2 node $g --changed nope..HEAD
expect 2 node $g
exit $fail
