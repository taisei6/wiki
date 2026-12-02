---
title: GitHub PagesとQuartz
tags: [学習中, 知識]
---

Markdown で書いたメモを、GitHub に置くだけで Web サイトとして公開する組み合わせ。Quartz がメモからサイトを組み立て、GitHub Pages が無料で公開する。このWiki自体がこの仕組みで動いている。

## なぜ必要か

学んだことを Mac、iPhone、iPad、Windows のどれからでも読みたい。アプリに閉じたメモだと端末を選ぶ。Web サイトにすればブラウザだけで読めるが、サイトを一から作ったりサーバーを管理したりするのは手間がかかる。

## 仕組み

```mermaid
flowchart LR
    A[Markdownを書く] -->|git push| B[GitHubのリポジトリ]
    B --> C[GitHub Actions<br>Quartzでサイトを組み立てる]
    C --> D[GitHub Pages<br>公開]
```

- **Quartz**：Markdown のメモからサイトを作る道具（静的サイトジェネレーター）。`[[ページ名]]` のリンク、タグの一覧、図（Mermaid）、数式、ページのつながりのグラフを自動で作る。
- **GitHub Actions**：push をきっかけに、GitHub のサーバーで自動で作業する仕組み。手元の Mac で組み立てる必要がない。
- **GitHub Pages**：リポジトリから作ったサイトを `ユーザー名.github.io/リポジトリ名` で公開する。公開リポジトリなら無料。

設定は2つのファイルだけ。

| ファイル | 中身 |
|---|---|
| `quartz.config.yaml` | サイトの名前、言語、URL（標準設定から変えた部分だけ） |
| `.github/workflows/deploy.yml` | 組み立てと公開の手順 |

## 出てきた場面

- 2026-12-02 [[AI行動原則と学習Wiki]]：このWikiを公開した。Quartz の最新版は手元の Node.js より新しい版を必要としたので、手元で組み立てる方式をやめ、GitHub Actions で組み立てる方式にした。

## 関連

- [[AIへの共通の指示ファイル]]

## 自分の言葉で

（まだ書いていません）

## 出典

- Quartz のドキュメント（https://quartz.jzhao.xyz/）
- GitHub Docs「GitHub Pages」
