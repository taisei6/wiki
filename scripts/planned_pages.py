"""書く予定のページの一覧を作る。

ほかのページから [[ページ名]] でリンクされているのに、まだファイルがないページを集め、
content/01_AI関連/01_Wiki運営/書く予定のページ.md に書き出す。
公開のたびに GitHub Actions が動かす（.github/workflows/deploy.yml）。
手元で試すときは、リポジトリの一番上で python3 scripts/planned_pages.py を実行する。
"""
import pathlib
import re

CONTENT = pathlib.Path(__file__).resolve().parent.parent / 'content'
OUT = CONTENT / '01_AI関連/01_Wiki運営/書く予定のページ.md'

FENCE = re.compile(r'```.*?```', re.S)
INLINE_CODE = re.compile(r'`[^`\n]*`')
WIKILINK = re.compile(r'(?<!!)\[\[([^\]]+)\]\]')
FRONT = re.compile(r'^---\n(.*?)\n---\n', re.S)


def meta(text):
    m = FRONT.match(text)
    return m.group(1) if m else ''


def title_of(path, text):
    m = re.search(r'^title:\s*(.+)$', meta(text), re.M)
    return m.group(1).strip().strip('"') if m else path.stem


pages = {}  # content からの相対パス（拡張子なし） -> (タイトル, 本文)
for p in CONTENT.rglob('*.md'):
    if p == OUT:
        continue
    text = p.read_text(encoding='utf-8')
    if re.search(r'^draft:\s*true\s*$', meta(text), re.M):
        continue  # 下書きは公開されないので「ない」ものとして扱う
    pages[p.relative_to(CONTENT).with_suffix('').as_posix()] = (title_of(p, text), text)

out_key = OUT.relative_to(CONTENT).with_suffix('').as_posix()
paths = {k.lower() for k in pages} | {out_key.lower()}  # このページ自体へのリンクは「ある」ものとする
names = {k.rsplit('/', 1)[-1].lower() for k in paths}


def exists(target):
    t = target.strip().lower()
    if '/' in t:
        t = t.rstrip('/')
        return t in paths or f'{t}/index' in paths
    return t in names


planned = {}  # 書く予定のページ名 -> リンクしているページのパスの集合
for path, (title, text) in pages.items():
    body = INLINE_CODE.sub('', FENCE.sub('', text))
    for raw in WIKILINK.findall(body):
        target = raw.split('|')[0].split('#')[0].strip()
        if not target or re.search(r'\.\w{2,4}$', target):
            continue  # 見出しだけへのリンクや、画像などのファイルは対象外
        if not exists(target):
            planned.setdefault(target, set()).add(path)


def link(path):
    title = pages[path][0]
    return f'[[{path}|{title}]]'


rows = sorted(planned.items(), key=lambda kv: (-len(kv[1]), kv[0]))
lines = [
    '---',
    'title: 書く予定のページ',
    '---',
    '',
    'ほかのページからリンクされているのに、まだ書いていないページの一覧。次に何を学ぶかの候補になる。',
    '',
    '公開のたびに自動で作り直すので、このページは手で直さない。リンクが多いものほど上に並ぶ。',
    '',
]
if rows:
    # 表にすると [[パス|題名]] の「|」が表の区切りとぶつかるので、箇条書きにする
    for name, refs in rows:
        lines.append(f'- **{name}**：{"、".join(link(r) for r in sorted(refs))} からリンク')
else:
    lines.append('（今はありません）')

OUT.write_text('\n'.join(lines) + '\n', encoding='utf-8')
print(f'書く予定のページ：{len(rows)}件 -> {OUT.relative_to(CONTENT)}')
