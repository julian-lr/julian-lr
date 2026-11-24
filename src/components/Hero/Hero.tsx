import ProfileCard from '../ProfileCard/ProfileCard'
import useLanguage from '../../hooks/useLanguage'
import styles from './Hero.module.scss'

export default function Hero() {
  const { t } = useLanguage()
  const { hero } = t

  return (
    <section id="top" className={styles.hero}>
      <div className={styles.intro}>
        <p className={styles.location}>{hero.location}</p>
        <h1 className={styles.name}>{hero.name}</h1>
        <p className={styles.role}>{hero.role}</p>
        <p className={styles.lead}>{hero.lead}</p>
        <div className={styles.actions}>
          <a href="#experience" className={styles.primary}>
            {hero.ctaPrimary}
          </a>
          <a href="#work-with-me" className={styles.secondary}>
            {hero.ctaSecondary}
          </a>
        </div>
      </div>
      <ProfileCard />
    </section>
  )
}
