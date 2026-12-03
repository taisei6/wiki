// 本文のページを日本語のページとして示す（<html lang="ja">）。
//
// Wiki の画面の文言（目次、検索、日付など）は英語にしたいので、quartz.config.yaml の locale は en-US にしている。
// Quartz は locale から <html lang> も決めるため、そのままだと日本語の本文が「英語のページ」になり、
// ブラウザが翻訳を勧めたり、読み上げが英語の声になったりする。
// Quartz はページの前置き（frontmatter）の lang を locale より優先するので、
// 前置きに lang がないページに "ja" を入れる。ページに lang を書けば、そちらが勝つ。
//
// ビルドの手順がいらないように、そのまま動く JavaScript を dist/ に置いている。

export default function PageLang() {
  return {
    name: "PageLang",
    markdownPlugins() {
      return [
        () => (_tree, file) => {
          const frontmatter = (file.data.frontmatter ??= {})
          if (frontmatter.lang == null) frontmatter.lang = "ja"
        },
      ]
    },
  }
}
