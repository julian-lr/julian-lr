import useLanguage from '../../hooks/useLanguage'
import styles from './WorkWithMe.module.scss'

export default function WorkWithMe() {
  const { t } = useLanguage()
  const { workWithMe } = t

  return (
    <section id="work-with-me" className={styles.workWithMe} aria-labelledby="work-with-me-title">
      <p className={styles.label}>{workWithMe.label}</p>
      <h2 id="work-with-me-title" className={styles.title}>{workWithMe.title}</h2>
      <p className={styles.intro}>{workWithMe.intro}</p>
      <div className={styles.options}>
        {workWithMe.options.map(option => (
          <div key={option.title} className={styles.option}>
            <p className={styles.tag}>{option.tag}</p>
            <h3>{option.title}</h3>
            <p className={styles.text}>{option.text}</p>
          </div>
        ))}
      </div>
      <p className={styles.cta}>
        <a href={t.links.bookCall} target="_blank" rel="noopener noreferrer">
          {workWithMe.bookCall}
        </a>
      </p>
    </section>
  )
}
