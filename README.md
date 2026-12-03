# TK Wiki

プロジェクトを横断して学んだことをまとめる、個人用の Wiki です（旧名：学習Wiki）。

- サイト: https://taisei6.github.io/wiki/
- ページは `content/` に Markdown で書きます。
- `main` に push すると、GitHub Actions が [Quartz](https://quartz.jzhao.xyz/) でサイトを作り、GitHub Pages に公開します。
- 設定は `quartz.config.yaml`（Quartz の標準設定から変えた部分だけ）にあります。
- 書体と色は [TK Design Book](https://taisei6.github.io/design/) の値を使います。`tokens.css` はビルドのときに公開中のものを `quartz/static/` に取ってきて（`deploy.yml`）、`quartz/styles/custom.scss` が取り込みます。Wiki には置きません。
- 画面の骨格（ヘッダー・左ナビ・帯・本文の列・目次）と、文字の大きさ・行送り・1行の字数・余白も TK Design Book に合わせています。Quartz の部品の配置は `quartz.config.yaml`、見た目は `quartz/styles/custom.scss` で変えています。
- 部品の形と動き（左ナビ・パンくず・日付・目次・タグ・表・コード・バックリンク・検索）は [Atlassian Design System](https://atlassian.design/) に合わせています。そのため、Quartz の部品のうち次のものは `quartz.config.yaml` で止めるか、出し方を変えています。
  - 出さない：グラフ、フッター、ダークモードと読書モードのボタン、読む時間、リンクに重ねたときの中身の小窓、外へ出るリンクの「↗」
  - 形を変える：プロパティの箱をやめて、題名の下にタグだけを並べる。検索の窓は右のプレビューを出さない1列にする
- 画面の文言（目次、検索、日付など）は英語にしています（`locale: en-US`）。本文のページは、自作のプラグイン `plugins/page-lang` が日本語のページ（`<html lang="ja">`）として示します。
- 自作のプラグイン `plugins/toc-current` が、Quartz の設定では変えられない次の4つを Atlassian に合わせます。
  - 目次の「いま読んでいる節」の印（画面の上から 60% の線を越えた最後の見出し）
  - 左ナビで、開いているフォルダの行の現在地の印
  - 目次の見出しの文言（Table of Contents → Contents）
  - 検索欄の薄い文字（Search for something... → Search TK Wiki）

  このプラグインはビルドのたびに GitHub の `main` から取ってくるので、変えたら push するまで公開サイトには出ません。
