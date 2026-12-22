import styles from './Button.module.css'

/* Button — `variant`: primary | secondary | ghost. */
export function Button({ variant = 'primary', icon: Icon, children, className = '', type = 'button', ...rest }) {
  return (
    <button type={type} className={`${styles.button} ${styles[variant]} ${className}`} {...rest}>
      {Icon && <Icon size={16} strokeWidth={2} aria-hidden="true" />}
      {children}
    </button>
  )
}
