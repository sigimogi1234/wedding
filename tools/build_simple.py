"""전체 버전(docs/index.html)에서 신부측 부모님 성함과 계좌만 바꾼 두 번째 버전(docs/simple/)을 만든다.
신랑측과 신부 본인은 전체 버전과 같고, 신부측 부모님은 아래 BRIDE_PARENTS 로 바뀐다.
docs/index.html, main.js, style.css, accounts.js 를 고친 뒤에는 이 스크립트를 다시 실행하고 함께 커밋한다.  python3 tools/build_simple.py"""
import os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS = os.path.join(ROOT, 'docs')

# 전체 버전의 신부측 부모님 → 이 버전의 신부측 부모님 (아버지, 어머니 순). 계좌번호를 받으면 bank, number 를 채운다.
FULL_PARENTS = ('김정규', '박선주')
BRIDE_PARENTS = [
    {'name': '최현근', 'bank': '', 'number': ''},
    {'name': '윤영숙', 'bank': '', 'number': ''},
]

def sub(s, pat, rep, flags=0):
    out, n = re.subn(pat, rep, s, flags=flags)
    assert n, pat
    return out

def read(*p):
    return open(os.path.join(DOCS, *p), encoding='utf8').read()

# 페이지
h = read('index.html')
h = sub(h, re.escape(f'{FULL_PARENTS[0]} · {FULL_PARENTS[1]}의 딸'), f"{BRIDE_PARENTS[0]['name']} · {BRIDE_PARENTS[1]['name']}의 딸")
h = sub(h, r'const ROOT = "";', 'const ROOT = "../";')                                     # 사진 경로 기준
h = sub(h, r'(href|src)="(style\.css|config\.js|main\.js|img/)', r'\1="../\2')              # 공용 파일은 한 칸 위에서 (accounts.js 는 이 폴더 것)
h = sub(h, r'content="https://sigimogi1234\.github\.io/wedding/"', 'content="https://sigimogi1234.github.io/wedding/simple/"')

# 계좌: 전체 버전의 accounts.js 에서 신부측 부모님 두 줄만 바꾼다
a = read('accounts.js')
a = sub(a, r'\A(//[^\n]*\n)+', '// 계좌 정보 (두 번째 버전, /simple/). tools/build_simple.py 가 docs/accounts.js 에서 만든다: 여기를 고치지 말고 그 스크립트를 고친다.\n')
for old, new in zip(FULL_PARENTS, BRIDE_PARENTS):
    a = sub(a, r"\{ name: '" + old + r"'[^}]*\}", "{ name: '%s', bank: '%s', number: '%s' }" % (new['name'], new['bank'], new['number']))

for bad in FULL_PARENTS:
    assert bad not in h and bad not in a, bad
assert '../accounts.js' not in h
out = os.path.join(DOCS, 'simple')
os.makedirs(out, exist_ok=True)
open(os.path.join(out, 'index.html'), 'w', encoding='utf8').write(h)
open(os.path.join(out, 'accounts.js'), 'w', encoding='utf8').write(a)
print('docs/simple/index.html, docs/simple/accounts.js 만듦')
