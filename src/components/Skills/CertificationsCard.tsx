import useLanguage from '../../hooks/useLanguage'
import styles from './InfoCard.module.scss'

export default function CertificationsCard() {
  const { t } = useLanguage()
  const { certifications } = t.skills

  return (
    <div className={styles.card}>
      <h3>{certifications.title}</h3>
      <ul className={styles.certifications}>
        {certifications.items.map(item => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}
