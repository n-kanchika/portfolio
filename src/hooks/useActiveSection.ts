import { useEffect, useState } from 'react'

/**
 * 画面中央付近にあるセクションの id を返す（ナビの現在地表示用）
 * enabled が false のとき（トップ以外のページ）は常に null
 */
export function useActiveSection(ids: string[], enabled: boolean) {
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    if (!enabled) return

    const lastId = ids[ids.length - 1]
    // 帯に入っているセクションと最後のセクションが全部見えているか
    let bandId: string | null = null
    let lastFullyVisible = false
    const update = () => setActiveId(lastFullyVisible ? lastId : bandId)

    // 40％〜50％の帯に入ったセクションを現在地とみなす
    const bandObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) bandId = entry.target.id
        }
        update()
      },
      { rootMargin: '-40% 0px -50% 0px' },
    )

    // 最後のセクションは高さが足りず帯まで届かないことがあるので、全体が見えたら現在地にする
    const lastObserver = new IntersectionObserver(
      ([entry]) => {
        lastFullyVisible = entry.intersectionRatio >= 0.99
        update()
      },
      { threshold: 1 },
    )

    for (const id of ids) {
      const el = document.getElementById(id)
      if (el) bandObserver.observe(el)
    }
    const lastEl = document.getElementById(lastId)
    if (lastEl) lastObserver.observe(lastEl)
    return () => {
      bandObserver.disconnect()
      lastObserver.disconnect()
    }
  }, [ids, enabled])

  return enabled ? activeId : null
}
