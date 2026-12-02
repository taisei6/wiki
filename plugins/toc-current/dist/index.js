// 目次の「いま読んでいる節」に印（class="is-current"）を付ける。
//
// 決め方は Atlassian の目次（atlassian.design の「Contents」）と同じ：
// 画面の上から 60% の線を越えた見出しのうち、いちばん後ろのもの。
// どの見出しもまだ線を越えていない（ページの頭にいる）ときは、印を付けない。
//
// Quartz 標準の目次は「画面の下端より上にある見出し」をすべて in-view にするので、
// その印は使わず、ここで別の印を付ける。見た目は quartz/styles/custom.scss。
//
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

document.addEventListener("nav", setupTocCurrent)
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
