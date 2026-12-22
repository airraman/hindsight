import { DEFAULT_CLIENT_ID } from '../data/clients'
import { paths } from '../modules/registry'
import { Eyebrow, TextLink } from '../components/ui'
import styles from './NotFound.module.css'

export default function NotFound() {
  return (
    <main className={styles.page}>
      <Eyebrow tone="accent">404</Eyebrow>
      <h1 className={styles.title}>This view doesn’t exist.</h1>
      <TextLink to={paths.explore(DEFAULT_CLIENT_ID)}>Return to Explore</TextLink>
    </main>
  )
}
