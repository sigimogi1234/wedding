"""전체 버전(docs/index.html)에서 부모님 성함과 '마음 전하실 곳'을 뺀 간단 버전(docs/simple/index.html)을 만든다.
docs/index.html, main.js, style.css 를 고친 뒤에는 이 스크립트를 다시 실행하고 함께 커밋한다.  python3 tools/build_simple.py"""
import os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = open(os.path.join(ROOT, 'docs', 'index.html'), encoding='utf8').read()

def sub(s, pat, rep, flags=0):
    out, n = re.subn(pat, rep, s, flags=flags)
    assert n, pat
    return out

h = sub(src, r'\n  <section class="gift" id="gift">.*?</section>\n', '\n', re.S)          # 마음 전하실 곳
h = sub(h, r'<p>[^<]*의 (아들|딸)<b>', '<p><b>')                                          # 부모님 성함 (신랑·신부 줄 둘 다)
h = sub(h, r'<script src="accounts\.js[^"]*"></script>\n', '')                            # 계좌·부모님 이름이 든 파일
h = sub(h, r'const ROOT = "";', 'const ROOT = "../";')                                     # 사진 경로 기준
h = sub(h, r'(href|src)="(style\.css|config\.js|main\.js|img/)', r'\1="../\2')              # 공용 파일은 한 칸 위에서
h = sub(h, r'content="https://sigimogi1234\.github\.io/wedding/"', 'content="https://sigimogi1234.github.io/wedding/simple/"')
for bad in ('이성훈', '임완수', '김정규', '박선주', 'accounts', 'id="gift"', '마음 전하실'):
    assert bad not in h, bad
out = os.path.join(ROOT, 'docs', 'simple')
os.makedirs(out, exist_ok=True)
open(os.path.join(out, 'index.html'), 'w', encoding='utf8').write(h)
print('docs/simple/index.html 만듦')
