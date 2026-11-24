import useLanguage from '../../hooks/useLanguage'
import styles from './Highlights.module.scss'

export default function Highlights() {
  const { t } = useLanguage()

  return (
    <section className={styles.highlights}>
      <ul className={styles.grid}>
        {t.highlights.map(item => (
          <li key={item.value}>
            <p className={styles.value}>{item.value}</p>
            <p className={styles.label}>{item.label}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
