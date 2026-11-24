import useLanguage from '../../hooks/useLanguage'
import EducationCard from './EducationCard'
import CertificationsCard from './CertificationsCard'
import LanguagesCard from './LanguagesCard'
import styles from './Skills.module.scss'

export default function Skills() {
  const { t } = useLanguage()
  const { skills } = t

  return (
    <section id="skills" className={styles.skills} aria-labelledby="skills-title">
      <p className={styles.label}>{skills.label}</p>
      <h2 id="skills-title" className={styles.title}>{skills.title}</h2>
      <div className={styles.groups}>
        {skills.groups.map(group => (
          <div key={group.title} className={styles.group}>
            <h3>{group.title}</h3>
            <p>{group.text}</p>
          </div>
        ))}
      </div>
      <div className={styles.cards}>
        <EducationCard />
        <CertificationsCard />
        <LanguagesCard />
      </div>
    </section>
  )
}
