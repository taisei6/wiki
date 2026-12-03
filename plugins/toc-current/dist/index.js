// 現在地の印を付ける。どちらも Atlassian（atlassian.design）と同じ決め方にする。
//
// 1. 目次の「いま読んでいる節」（class="is-current"）
//    画面の上から 60% の線を越えた見出しのうち、いちばん後ろのもの。
//    どの見出しもまだ線を越えていない（ページの頭にいる）ときは、印を付けない。
//    Quartz 標準の目次は「画面の下端より上にある見出し」をすべて in-view にするので、
//    その印は使わず、ここで別の印を付ける。
//
// 2. 左ナビの、いま開いているフォルダの行（class="is-current"）
//    Quartz の左ナビは、ページの行にしか現在地の印（active）を付けない。
//    Atlassian のサイドナビは、まとまりの Overview を開くとその行を現在地にするので、
//    フォルダのページを開いているときは、そのフォルダの行に印を付ける。
//
// あわせて、目次の見出し（Contents）と検索欄の薄い文字（Search TK Wiki）の文言を Atlassian に合わせる。
//
// 見た目は quartz/styles/custom.scss。
// ビルドの手順がいらないように、そのまま動く JavaScript を dist/ に置いている。

const script = `
const LINE = 0.6 // 画面の上から 60%

function setupTocCurrent() {
  const links = Array.from(document.querySelectorAll(".toc a[data-for]"))
  if (links.length === 0) return
  const headings = links.map((a) => document.getElementById(a.dataset.for))

  const mark = () => {
    const line = window.innerHeight * LINE
    let current = -1
    headings.forEach((h, i) => {
      if (h && h.getBoundingClientRect().top <= line) current = i
    })
    links.forEach((a, i) => {
      const on = i === current
      a.classList.toggle("is-current", on)
      if (on) a.setAttribute("aria-current", "true")
      else a.removeAttribute("aria-current")
    })
  }

  // 見出しの位置を読むだけの軽い処理なので、スクロールのたびにそのまま呼ぶ
  mark()
  window.addEventListener("scroll", mark, { passive: true })
  window.addEventListener("resize", mark)
  window.addCleanup?.(() => {
    window.removeEventListener("scroll", mark)
    window.removeEventListener("resize", mark)
  })
}

// フォルダの行の data-folderpath（例：03_学習ノート/01_電子回路/index）と、
// いまのページの slug（body の data-slug）が同じなら、そのフォルダのページを開いている
function markFolderCurrent() {
  const here = document.body.dataset.slug
  document.querySelectorAll(".explorer .folder-container").forEach((row) => {
    const on = !!here && row.dataset.folderpath === here
    row.classList.toggle("is-current", on)
    const link = row.querySelector("a[href]")
    if (!link) return
    if (on) link.setAttribute("aria-current", "page")
    else link.removeAttribute("aria-current")
  })
}

// 左ナビは、Quartz がページの一覧を読み込んでから描く（nav より後になることがある）。
// そこで、左ナビの中身が描き直されるたびに印を付け直す
function setupFolderCurrent() {
  markFolderCurrent()
  const explorer = document.querySelector(".explorer")
  if (!explorer) return
  const observer = new MutationObserver(markFolderCurrent)
  observer.observe(explorer, { childList: true, subtree: true })
  window.addCleanup?.(() => observer.disconnect())
}

// 目次の見出しの文言を Atlassian と同じ「Contents」にする（Quartz には文言を変える設定がない）。
// 見た目は custom.scss が先に Contents にしているので、ここでは読み上げ用の文字をそろえる
function renameTocHeader() {
  document.querySelectorAll(".toc-header h3").forEach((h) => {
    h.textContent = "Contents"
  })
}

// 検索欄の薄い文字も、Atlassian（Search the Atlassian Design System）と同じくサイト名を入れる。
// 検索の窓は押してから開くので、差し替える前の文言が見えることはない
function renameSearchPlaceholder() {
  document.querySelectorAll(".search-bar").forEach((input) => {
    input.placeholder = "Search TK Wiki"
    input.setAttribute("aria-label", "Search TK Wiki")
  })
}

document.addEventListener("nav", () => {
  renameTocHeader()
  renameSearchPlaceholder()
  setupTocCurrent()
  setupFolderCurrent()
})
`

export default function TocCurrent() {
  return {
    name: "TocCurrent",
    // ページの中身は変えない（Quartz は変換の段を1つ以上持つ変換プラグインしか受け付けないため、空で置く）
    htmlPlugins() {
      return []
    },
    externalResources() {
      return {
        js: [{ script, loadTime: "afterDOMReady", contentType: "inline" }],
      }
    },
  }
}
