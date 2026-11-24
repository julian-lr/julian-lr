import useLanguage from '../../hooks/useLanguage'
import styles from './Contact.module.scss'

export default function Contact() {
  const { t } = useLanguage()
  const { contact, links } = t

  return (
    <section id="contact" className={styles.contact} aria-labelledby="contact-title">
      <div className={styles.box}>
        <div className={styles.text}>
          <h2 id="contact-title" className={styles.title}>
            {contact.titleBefore}
            <span className={styles.accent}>{contact.titleAccent}</span>
          </h2>
          <p className={styles.blurb}>{contact.text}</p>
        </div>
        <div className={styles.actions}>
          <a href={links.email} className={styles.email}>
            {contact.email}
          </a>
          <a href={links.bookCall} className={styles.outline} target="_blank" rel="noopener noreferrer">
            {contact.bookCall}
          </a>
          <div className={styles.small}>
            <a href={links.linkedin} className={styles.outline} target="_blank" rel="noopener noreferrer">
              {contact.linkedin}
            </a>
            <a href={links.github} className={styles.outline} target="_blank" rel="noopener noreferrer">
              {contact.github}
            </a>
            <a href={links.cv} className={styles.outline}>
              {contact.cv}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
