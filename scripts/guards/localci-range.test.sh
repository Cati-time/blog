#!/usr/bin/env bash
# localci_ci 가 «이 묶음» 을 바르게 잡는지 재는 짝 시험(T-013856) — 임시 저장소에서 진짜 localci_ci 를 부른다.
#   레인 게이트는 통합선을 레인에 머지한 뒤 돌아서 HEAD^1..HEAD 가 남의 커밋이다. 러너는 레인을 통합선에 머지해서 HEAD^1..HEAD 가 레인의 커밋이다.
#   빌드(npm)와 check-seo · check-wording 은 부른 인자만 적는 가짜다. 두 가드는 진짜다.
# 쓰임: localci-range.test.sh [<localci.sh>] — 다른 판을 넘기면 그 판을 잰다(고치기 전 재현).
set -u
unset GIT_DIR GIT_WORK_TREE GIT_INDEX_FILE   # 훅에서 불려도 임시 저장소만 건드린다
here=$(cd "$(dirname "$0")" && pwd); decl=$(cd "$(dirname "${1:-$here/../localci.sh}")" && pwd)/$(basename "${1:-localci.sh}")
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
export GIT_AUTHOR_NAME=t GIT_AUTHOR_EMAIL=t@t GIT_COMMITTER_NAME=t GIT_COMMITTER_EMAIL=t@t
fail=0; d=$tmp/repo; log=$tmp/log
mkdir -p "$tmp/bin" "$d/scripts/guards" "$d/src/data" "$d/docs"; printf '#!/bin/sh\nexit 0\n' > "$tmp/bin/npm"; chmod +x "$tmp/bin/npm"
cp "$decl" "$d/scripts/localci.sh"; cp "$here/wording-decision.sh" "$here/review-rounds.mjs" "$d/scripts/guards/"
for k in seo wording; do echo "console.log('부름 $k', process.argv.slice(2).join(' '))" > "$d/scripts/check-$k.mjs"; done
g() { git -C "$d" "$@"; }
c() { echo "$RANDOM$RANDOM" >> "$d/$1"; g add -A; g commit -qm "$2"; }
post() { mkdir -p "$d/src/content/blog/$1"; [ -f "$d/src/content/blog/$1/index.md" ] || printf -- '---\ntitle: x\ndraft: true\n---\n' > "$d/src/content/blog/$1/index.md"; c "src/content/blog/$1/index.md" "$2"; }
lane() { g checkout -qB lane main; }                              # 통합선 끝에서 새 레인
other() { g checkout -q main; "$@"; g checkout -q lane; }          # 그 사이 통합선에 든 남의 커밋
gate() { g merge -q --no-ff main -m 'gate merge' >/dev/null; ci gate "${1-$(g merge-base main HEAD)}"; }   # 게이트 = 통합선을 받고 기준점을 건넨다
line() { g checkout -q main; g merge -q --no-ff lane -m 'line merge'; ci line ''; }                       # 러너 = 레인을 통합선에 머지
ci() { : > "$log"; env PATH="$tmp/bin:$PATH" LOCALCI_ROUND="$1" LOCALCI_BASE_SHA="$2" bash -c '. "$1/scripts/localci.sh"; localci_ci "$1" "$2"' _ "$d" "$log"; rc=$?; }
want() { # 이름 · rc · 로그에 있어야 할 글 · 없어야 할 글
	local bad=''; [ "$rc" = "$2" ] || bad="rc $rc(기대 $2)"
	[ -z "${3:-}" ] || grep -qF -- "$3" "$log" || bad="$bad · 로그에 «$3» 없음"
	[ -z "${4:-}" ] || ! grep -qF -- "$4" "$log" || bad="$bad · 로그에 «$4» 있음"
	if [ -n "$bad" ]; then echo "짝 시험 실패: 범위 $1 → $bad"; fail=1; else echo "짝 시험 통과: 범위 $1 rc $rc"; fi
}
full() { grep -qx '부름 seo ' "$log" || { echo "짝 시험 실패: 범위 $1 전체 check:seo 가 안 돎"; fail=1; }; }
git init -q -b main "$d"; c docs/a base
lane; c docs/a 'edit: 첫 일'; g checkout -q main; g merge -q --no-ff lane -m 'line merge'; g checkout -q lane; c docs/b 'edit: 이어 하는 일'
gate;  want 'R1 착지한 가지에 새 커밋 · 들어온 것은 머지 커밋뿐' 0 '커밋 1 ·'
lane; c docs/b 'edit: 용어 결정 반영'; other c docs/z 'edit: 남의 일'
gate;  want 'R2 내 커밋에 등록 없는 용어 결정' 15
lane; c docs/b 'edit: 오타'; other c docs/z 'edit: 용어 결정(남)'
gate;  want 'R3 용어 결정은 남의 커밋에만' 0
lane; c docs/b 'edit: 용어 결정 반영'; c docs/b 'edit: 오타'
gate;  want 'R4 머지 없음 · 용어 결정이 끝에서 둘째' 15
lane; post mine 'edit: 본문'; other c docs/z 'edit: 남의 일'
gate;  want 'R5 내 글에 검수 표지 없음' 16
lane; post mine $'edit: 본문\n\nReview-Skip: mine 시험'; other c docs/z 'edit: 남의 일'
gate;  want 'R6 내 글의 글 레인 덧이 돎 — seo' 0 '부름 seo mine --strict'; want 'R6 내 글의 글 레인 덧이 돎 — wording' 0 '부름 wording mine --strict'
lane; c docs/b 'edit: 오타'; other post theirs 'edit: 남의 글'
gate;  want 'R7 남의 글은 다시 안 봄' 0 '바뀐 글 없음' '부름 seo theirs'
lane; c docs/b 'edit: 오타'
gate ''; want 'G1 기준점이 빔' 17
g checkout -q main; c docs/z 'edit: 남의 일'; far=$(g rev-parse main); g checkout -q lane
ci gate "$far"; want 'G2 기준점이 HEAD 의 조상이 아님' 17
ci gate 0123456789012345678901234567890123456789; want 'G3 기준점이 없는 커밋' 17
lane
m=$(g commit-tree -p main -p main~1 -m 'merge only' 'main^{tree}'); g reset -q --hard "$m"
gate;  want 'G4 새 커밋 0(머지 커밋뿐) — 두 가드만 건너뜀' 0 '새 커밋 없음' '범위 안 커밋 0'; full G4
echo y >> "$d/docs/b"; g add -A; g commit -q --amend -m 'merge with change'
gate;  want 'G5 머지 커밋에 숨은 변경' 15 '범위 안 커밋 0'
g checkout -qB side main; g commit -q --allow-empty -m 'edit: 용어 결정(옆 레인 · 내용 차이 0)'; lane; g merge -q --no-ff side -m 'merge side'
gate;  want 'G6 옆 레인만 머지한 레인 — 그 커밋도 이 묶음' 15
lane; post mine 'edit: 본문'; g checkout -q main; g merge -q --no-ff lane -m 'line merge'; g checkout -q lane; g merge -q --ff-only main
gate;  want 'G7 통합선 끝의 게이트(--compare) — 마지막 묶음을 봄' 16; g checkout -q main; g reset -q --hard HEAD^1
lane; c docs/b 'edit: 오타'; line; want 'L1 러너 · 평범한 레인' 0 '커밋 1 ·'; full L1; ci '' ''; want 'L1 회차 표지가 빔 — 러너처럼' 0 '커밋 1 ·'; g reset -q --hard HEAD^1
lane; c docs/b 'edit: 용어 결정 반영'; c docs/b 'edit: 오타'; line; want 'L2 러너 · 등록 없는 용어 결정' 15; g reset -q --hard HEAD^1
lane; post mine 'edit: 본문'; line; want 'L3 러너 · 검수 표지 없는 글' 16; g reset -q --hard HEAD^1
lane; post mine $'edit: 본문\n\nReview-Skip: mine 시험'; line; want 'L4 러너 · 글 레인 덧이 돎' 0 '부름 seo mine --strict'; g reset -q --hard HEAD^1
lane; g reset -q --hard "$(g commit-tree -p main -p main~1 -m 'merge only' 'main^{tree}')"; line; want 'L5 러너 · 머지 커밋뿐인 묶음은 전처럼 멈춤' 15 '범위 안 커밋 0'
exit $fail
