import useLanguage from '../../hooks/useLanguage'
import styles from './InfoCard.module.scss'

export default function EducationCard() {
  const { t } = useLanguage()
  const { education } = t.skills

  return (
    <div className={styles.card}>
      <h3>{education.title}</h3>
      <ul className={styles.education}>
        {education.items.map(item => (
          <li key={item.title}>
            <strong>{item.title}</strong>
            <br />
            <span className={styles.detail}>{item.detail}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
