---
title: Astro
tags: [学習中, 知識]
---

Markdown と部品（コンポーネント）から、静的な Web サイトを作る道具。文書やブログのような「読むサイト」に向いていて、できあがるのはふつうの HTML なので速い。

## なぜ必要か

ページが20枚を超えると、HTML を1枚ずつ手で書くのは無理がある。左ナビ、前後のページへのリンク、題名の帯は全ページで同じ形なのに、1か所を直すと全部を直すことになる。

Astro では、形（部品）と中身（Markdown）を分けて書く。形を1か所で直せば、全ページに反映される。

## 仕組み

```mermaid
flowchart LR
  A["Markdown<br>src/content/rules/*.md"] --> C["ページの型<br>src/pages/[...slug].astro"]
  B["部品<br>src/components/*.astro"] --> C
  C --> D["HTML<br>dist/"]
```

- **部品（.astro ファイル）**：上の `---` で囲んだ部分にデータの準備（JavaScript）を書き、下に HTML と、その部品だけに効く `<style>` を書く。
- **content collections**：Markdown のファイルを集めて、データとして扱う仕組み。`src/content.config.ts` で「題名・導入文・更新日が必要」のように項目を決めておくと、足りないファイルがあればビルドの時点でエラーになる。
- **動的なページ（`[...slug].astro`）**：1つの型から、Markdown のファイルの数だけページを作る。`getStaticPaths()` で「どのページを作るか」を返す。
- **MDX**：Markdown の中で部品を使える形式（.mdx）。ボタンの見本など、本文に部品を置きたいページだけで使う。
- **rehype プラグイン**：Markdown から HTML に変える途中で、HTML を書き換える小さな関数。文末の「——Research」を札に変えるのに使った。

## 出てきた場面

- 2026-12-02 [[TK Design Book]]：Starlight（Astro の文書サイト用テーマ）を使わず、骨格を自分たちで部品にした。手元の Node が古く、Astro 7 ではなく 6 を使った。

## 関連

- [[TK Design Book]]：Astro で作ったサイト
- [[デザイントークン]]：部品が使う値のまとめ方

## 自分の言葉で

（まだ書いていません）

## 出典

- Astro Docs「Content collections」 https://docs.astro.build/en/guides/content-collections/
- Astro Docs「Routing」 https://docs.astro.build/en/guides/routing/
