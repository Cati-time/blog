#!/usr/bin/env bash
# 문서만 회차 짝 가드(WORKFLOW 칸 13-1 · canon C170 «예외 목록 짝 가드» · ADR-0011) —
# scripts/localci.sh 의 판별(LOCALCI_DOCS_GLOB · 없으면 러너 기본값 «*.md» · 예외 LOCALCI_DOCS_EXCLUDE)로 «문서» 로 판별되는 추적 파일 중 빌드 입력 자리에 든 것이 0 인지 잰다.
# 인자로 파일 목록을 주면 그 목록만 본다(짝 시험용). exit 0 = 0 · 1 = 빌드 입력이 문서로 판별됨 · 2 = 선언을 정해진 꼴로 못 읽음 / 대상 0
set -u
cd "$(dirname "$0")/../.."
# 선언 파일은 source 하지 않는다(러너가 source 하는 라이브러리 — 글자로만 읽는다). 그래서 꼴을 좁게 받는다:
#   GLOB  = 없거나 «LOCALCI_DOCS_GLOB='…'» 한 줄 하나(들여쓰기 · export · 큰따옴표 · 뒤 주석 · += · 두 번 선언 = exit 2)
#   EXCLUDE = 없거나 «LOCALCI_DOCS_EXCLUDE='첫 줄» 로 열고 «…'» 로 닫는 한 덩이(같은 금지 · 닫는 따옴표 뒤 글자 = exit 2)
#   옛 이름 LOCALCI_LIGHT_EXCLUDE 는 러너만 읽고 이 가드는 모르니 두지 않는다(있으면 exit 2).
# 짝 시험만 쓰는 환경변수(일반 이름이 새어 들지 않게 접두어): DOCSGLOB_TEST_DECL(선언 파일 갈음) · DOCSGLOB_TEST_GLOB · DOCSGLOB_TEST_EXCLUDE('' = 예외 없음).
decl=${DOCSGLOB_TEST_DECL:-scripts/localci.sh}
[ -r "$decl" ] || { echo "docs-glob: $decl 못 읽음"; exit 2; }
grep -qE '^[[:space:]]*(export[[:space:]]+)?LOCALCI_LIGHT_EXCLUDE\+?=' "$decl" && { echo "docs-glob: 옛 이름 LOCALCI_LIGHT_EXCLUDE 선언 — LOCALCI_DOCS_EXCLUDE 로"; exit 2; }
ng=$(grep -cE '^[[:space:]]*(export[[:space:]]+)?LOCALCI_DOCS_GLOB\+?=' "$decl")
if [ "$ng" -eq 0 ]; then dglob='*.md'
elif [ "$ng" -eq 1 ] && grep -qE "^LOCALCI_DOCS_GLOB='[^']*'$" "$decl"; then dglob=$(sed -n "s/^LOCALCI_DOCS_GLOB='\([^']*\)'$/\1/p" "$decl")
else echo "docs-glob: LOCALCI_DOCS_GLOB 선언이 정해진 꼴(한 줄 · 작은따옴표 · 뒤 글자 없음 · 한 번)이 아님"; exit 2; fi
ne=$(grep -cE '^[[:space:]]*(export[[:space:]]+)?LOCALCI_DOCS_EXCLUDE\+?=' "$decl")
if [ "$ne" -eq 0 ]; then dex=''
elif [ "$ne" -eq 1 ] && grep -qE "^LOCALCI_DOCS_EXCLUDE='" "$decl"; then
  dex=$(awk "/^LOCALCI_DOCS_EXCLUDE='/{on=1; sub(/^LOCALCI_DOCS_EXCLUDE='/,\"\")} on{ if (index(\$0,\"'\")) { if (\$0 !~ /^[^']*'\$/) { bad=1 } sub(/'\$/,\"\"); print; on=0; done=1 } else print } END{ if (bad || !done) exit 3 }" "$decl") \
    || { echo "docs-glob: LOCALCI_DOCS_EXCLUDE 선언이 정해진 꼴(작은따옴표 한 덩이 · 닫는 따옴표 뒤 글자 없음)이 아님"; exit 2; }
else echo "docs-glob: LOCALCI_DOCS_EXCLUDE 선언이 정해진 꼴(작은따옴표 · 한 번)이 아님"; exit 2; fi
globs=${DOCSGLOB_TEST_GLOB:-$dglob}
ex=${DOCSGLOB_TEST_EXCLUDE-$dex}
[ -z "$globs" ] && { echo "docs-glob: 판별 패턴 빈 값"; exit 2; }
# 러너처럼 경로를 따옴표 없이 받는다(한글 이름이 «"src/…\353…"» 로 나와 *.md 를 비껴가지 않게)
if [ $# -gt 0 ]; then files=$(printf '%s\n' "$@"); else files=$(git -c core.quotepath=false ls-files); fi
[ -z "$(printf '%s' "$files" | tr -d '\n')" ] && { echo "docs-glob: 대상 0"; exit 2; }
bad=""; n=0; set -f
while IFS= read -r f; do
  [ -n "$f" ] || continue; fl=$(printf '%s' "$f" | tr '[:upper:]' '[:lower:]'); hit=0
  for g in $globs; do case "$fl" in $g) hit=1 ;; esac; done
  # 러너와 같은 꼴: 예외는 원래 대소문자 경로에 줄마다 하나를 정확히 또는 패턴으로 맞춘다
  if [ "$hit" = 1 ] && [ -n "$ex" ]; then while IFS= read -r p; do [ -n "$p" ] || continue; { [ "$f" = "$p" ] || case "$f" in $p) true ;; *) false ;; esac; } && { hit=0; break; }; done <<< "$ex"; fi
  [ "$hit" = 1 ] || continue; n=$((n + 1))
  # 빌드 입력 자리 — `npm ci` · `npm run build` 가 읽는 것(글 · 정적 파일 · 뿌리 설정 · 잠금 · 노드 판)
  case "$fl" in src/*|public/*|astro.config.*|site.config.*|package.json|package-lock.json|tsconfig*.json|.nvmrc|.npmrc) bad="$bad$f"$'\n' ;; esac
done <<< "$files"
set +f
if [ -n "$bad" ]; then printf '%s' "$bad"; echo "docs-glob: 문서 판별 $n · 빌드 입력 $(printf '%s' "$bad" | grep -c .)"; exit 1; fi
echo "docs-glob: 문서 판별 $n · 빌드 입력 0"
