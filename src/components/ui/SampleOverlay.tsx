import styles from './SampleOverlay.module.css'

/** 実案件のイメージ写真に重ねる「Sample Image」表示。親要素に position: relative が必要 */
export function SampleOverlay() {
  return (
    <span className={styles.overlay}>
      <span className={styles.label}>Sample Image</span>
    </span>
  )
}
