import useLanguage from '../../hooks/useLanguage'
import styles from './InfoCard.module.scss'

export default function LanguagesCard() {
  const { t } = useLanguage()
  const { languages } = t.skills

  return (
    <div className={styles.card}>
      <h3>{languages.title}</h3>
      <ul className={styles.languages}>
        {languages.items.map(item => (
          <li key={item.name}>
            <span>{item.name}</span>
            <span className={styles.level}>{item.level}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
