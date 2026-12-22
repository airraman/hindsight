import styles from './Card.module.css'

/*
 * Card — the primary container. Near-square corners, hairline border,
 * no shadow. `tone`: "default" | "dark" | "muted".
 */
export function Card({ as: Tag = 'section', tone = 'default', padded = true, className = '', children, ...rest }) {
  const cls = [styles.card, styles[tone], padded && styles.padded, className].filter(Boolean).join(' ')
  return (
    <Tag className={cls} {...rest}>
      {children}
    </Tag>
  )
}

/* Title row with an optional action (usually a <TextLink>), ruled beneath. */
export function CardHeader({ title, icon: Icon, action, as: Heading = 'h3', ruled = true }) {
  return (
    <header className={`${styles.header} ${ruled ? styles.ruled : ''}`}>
      <div className={styles.titleWrap}>
        {Icon && (
          <span className={styles.iconBox} aria-hidden="true">
            <Icon size={16} strokeWidth={2} />
          </span>
        )}
        <Heading className={styles.title}>{title}</Heading>
      </div>
      {action && <div className={styles.action}>{action}</div>}
    </header>
  )
}

/* Stacked content block, separated from siblings by a hairline. */
export function CardSection({ children, className = '' }) {
  return <div className={`${styles.section} ${className}`}>{children}</div>
}
