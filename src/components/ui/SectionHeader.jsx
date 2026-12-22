import styles from './SectionHeader.module.css'

/*
 * SectionHeader — "01 \ CLIENT INTELLIGENCE" with a right-aligned
 * description. The red backslash is the identity's signature mark.
 */
export function SectionHeader({ number, title, description, as: Heading = 'h2', id }) {
  return (
    <header className={styles.header}>
      <Heading className={styles.title} id={id}>
        {number && <span className={styles.number}>{number}</span>}
        {number && <span className={styles.slash} aria-hidden="true">\</span>}
        <span>{title}</span>
      </Heading>
      {description && <p className={styles.description}>{description}</p>}
    </header>
  )
}
