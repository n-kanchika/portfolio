import styles from './Footer.module.css'

export function Footer({ name }: { name: string }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.links}>
        当サイトの画像は
        <a rel="noopener noreferrer" href="https://unsplash.com/">
          Unsplash
        </a>
        、
        <a rel="noopener noreferrer" href="https://www.photo-ac.com/">
          Photo AC
        </a>
        を利用しています。
      </div>
      <div className={styles.copyright}>
        &copy; {new Date().getFullYear()} {name}
      </div>
    </footer>
  )
}
