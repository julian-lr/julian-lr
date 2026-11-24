import RichText from '../RichText/RichText'
import useLanguage from '../../hooks/useLanguage'
import styles from './Experience.module.scss'

export default function Experience() {
  const { t } = useLanguage()
  const { experience } = t

  return (
    <section id="experience" className={styles.experience} aria-labelledby="experience-title">
      <p className={styles.label}>{experience.label}</p>
      <div className={styles.heading}>
        <h2 id="experience-title" className={styles.title}>{experience.title}</h2>
        <a href={t.links.linkedin} className={styles.linkedin} target="_blank" rel="noopener noreferrer">
          {experience.linkedin}
        </a>
      </div>
      <ol className={styles.list}>
        {experience.items.map(item => (
          <li key={item.dates} className={styles.item}>
            <p className={styles.dates}>{item.dates}</p>
            <div className={styles.body}>
              <h3 className={styles.itemTitle}>{item.title}</h3>
              {item.text && (
                <p className={styles.text}>
                  <RichText text={item.text} />
                </p>
              )}
              {item.roles && (
                <ul className={styles.roles}>
                  {item.roles.map(role => (
                    <li key={role.role}>
                      <strong>{role.role}</strong> ({role.years}). {role.text}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
