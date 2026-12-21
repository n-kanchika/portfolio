import { Link } from 'react-router'

import { SampleOverlay } from '@/components/ui/SampleOverlay'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { WorkTag } from '@/components/ui/WorkTag'
import type { Work } from '@/types'
import { yearLabels } from '@/utils/period'

import styles from './Works.module.css'

export function Works({ works }: { works: Work[] }) {
  const labels = yearLabels(works)

  return (
    <section id="works">
      <SectionTitle number="01">Works</SectionTitle>
      <ul className={styles.list}>
        {works.map((work, i) => (
          <li key={work.id} className={styles.item}>
            <div className={styles.timeline}>
              {labels[i].length > 0 && (
                <>
                  <span className={styles.dot} aria-hidden="true" />
                  <span className={styles.year}>
                    {labels[i].map((year) => (
                      <span key={year}>{year}</span>
                    ))}
                  </span>
                </>
              )}
            </div>

            <Link to={`/works/${work.id}`} className={styles.row}>
              <div className={styles.body}>
                <h3 className={styles.title}>
                  {work.title}
                  <span className={styles.arrow} aria-hidden="true">
                    →
                  </span>
                </h3>
                {work.client && <p className={styles.client}>{work.client}</p>}
                <div className={styles.meta}>
                  <WorkTag genre={work.genre} />
                  {work.tags?.map((tag) => (
                    <span key={tag} className={styles.tech}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className={styles.thumb}>
                <img src={work.thumbnail.url} alt="" loading="lazy" width={800} height={500} />
                {work.genre === 'work' && <SampleOverlay />}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
