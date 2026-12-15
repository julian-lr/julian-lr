import useLanguage from '../../hooks/useLanguage'
import styles from './About.module.scss'

export default function About() {
  const { t } = useLanguage()
  const { about } = t

  return (
    <section id="about" className={styles.about} aria-labelledby="about-title">
      <div className={styles.photo}>
        <img src="/profile.jpg" alt={about.photoAlt} width={800} height={800} loading="lazy" decoding="async" />
      </div>
      <div className={styles.text}>
        <p className={styles.label}>{about.label}</p>
        <h2 id="about-title" className={styles.title}>{about.title}</h2>
        {about.paragraphs.map(paragraph => (
          <p key={paragraph} className={styles.paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  )
}
