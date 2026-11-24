import useLanguage from '../../hooks/useLanguage'
import styles from './ProfileCard.module.scss'

export default function ProfileCard() {
  const { t } = useLanguage()
  const { profile } = t.hero

  return (
    <div className={styles.card}>
      <p className={styles.title}>{profile.title}</p>
      <dl className={styles.rows}>
        {profile.rows.map(row => (
          <div key={row.label} className={styles.row}>
            <dt>{row.label}</dt>
            <dd>{row.value}</dd>
          </div>
        ))}
      </dl>
      <p className={styles.status}>
        <span>{profile.statusLabel}</span>
        <span className={styles.statusValue}>
          <span aria-hidden="true">● </span>
          {profile.statusValue}
        </span>
      </p>
    </div>
  )
}
