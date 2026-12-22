import { Eyebrow } from './Eyebrow'
import styles from './PageHeader.module.css'

/* PageHeader — eyebrow, large title, meta line and an optional aside. */
export function PageHeader({ eyebrow, title, meta, aside }) {
  return (
    <header className={styles.header}>
      <div className={styles.main}>
        {eyebrow && <Eyebrow className={styles.eyebrow}>{eyebrow}</Eyebrow>}
        <h1 className={styles.title}>{title}</h1>
        {meta && <p className={styles.meta}>{meta}</p>}
      </div>
      {aside && <div className={styles.aside}>{aside}</div>}
    </header>
  )
}
