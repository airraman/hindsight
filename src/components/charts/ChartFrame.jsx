import { Table2 } from 'lucide-react'
import styles from './Charts.module.css'

/*
 * ChartFrame — title, subtitle, the chart, and a table view so no value
 * is ever gated behind hover. `table`: { columns: [], rows: [[]] }.
 */
export function ChartFrame({ title, subtitle, children, table, footnote }) {
  return (
    <figure className={styles.frame}>
      <figcaption className={styles.caption}>
        <span className={styles.title}>{title}</span>
        {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
      </figcaption>
      {children}
      {footnote && <p className={styles.footnote}>{footnote}</p>}
      {table && (
        <details className={styles.tableView}>
          <summary>
            <Table2 size={12} aria-hidden="true" /> View as table
          </summary>
          <table>
            <thead>
              <tr>
                {table.columns.map((c) => (
                  <th key={c} scope="col">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((r, i) => (
                <tr key={i}>
                  {r.map((cell, j) => (j === 0 ? <th key={j} scope="row">{cell}</th> : <td key={j}>{cell}</td>))}
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      )}
    </figure>
  )
}

/* Tooltip positioned over the plot; values lead, labels follow. */
export function Tooltip({ x, y, title, lines, align = 'center' }) {
  return (
    <div className={`${styles.tooltip} ${styles[`tip_${align}`]}`} style={{ left: `${x}%`, top: y }} role="status">
      {lines.map(([value, label]) => (
        <p key={label} className={styles.tipLine}>
          <strong>{value}</strong> <span>{label}</span>
        </p>
      ))}
      {title && <p className={styles.tipTitle}>{title}</p>}
    </div>
  )
}
