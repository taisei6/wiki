# 学習Wiki

プロジェクトを横断して学んだことをまとめる、個人用の学習Wikiです。

- サイト: https://taisei6.github.io/wiki/
- ページは `content/` に Markdown で書きます。
- `main` に push すると、GitHub Actions が [Quartz](https://quartz.jzhao.xyz/) でサイトを作り、GitHub Pages に公開します。
- 設定は `quartz.config.yaml`（Quartz の標準設定から変えた部分だけ）にあります。
- 書体と色は [TK Design Book](https://taisei6.github.io/design/) の値を使います。`tokens.css` はビルドのときに公開中のものを `quartz/static/` に取ってきて（`deploy.yml`）、`quartz/styles/custom.scss` が取り込みます。Wiki には置きません。
- 文字の大きさ・行送り・1行の字数・余白は、まだ共通デザインガイドラインの値で、`quartz/styles/custom.scss` で指定しています。
