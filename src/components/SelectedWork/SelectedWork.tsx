import RichText from '../RichText/RichText'
import useLanguage from '../../hooks/useLanguage'
import styles from './SelectedWork.module.scss'

// Decorative illustration of the component library and test data extension
function ProjectVisual() {
  return (
    <div className={styles.visual} aria-hidden="true">
      <div className={styles.email}>
        <div className={styles.block}>header</div>
        <div className={`${styles.block} ${styles.heroBlock}`}>hero</div>
        <div className={styles.cards}>
          <div className={styles.block}>card</div>
          <div className={styles.block}>card</div>
        </div>
        <div className={styles.cta}>CTA</div>
        <div className={`${styles.block} ${styles.footerBlock}`}>footer</div>
      </div>
      <div className={styles.testData}>
        <span className={styles.testDataName}>test_data_DE</span>
        <br />✓ case 01 · no name
        <br />✓ case 02 · premium
        <br />✓ case 03 · ES locale
        <br />✓ case 04 · …
      </div>
    </div>
  )
}

export default function SelectedWork() {
  const { t } = useLanguage()
  const { work } = t

  return (
    <section id="work" className={styles.work} aria-labelledby="work-title">
      <p className={styles.label}>{work.label}</p>
      <h2 id="work-title" className={styles.title}>{work.title}</h2>
      <article className={styles.project}>
        <ProjectVisual />
        <div className={styles.details}>
          <p className={styles.meta}>{work.project.meta}</p>
          <h3 className={styles.projectTitle}>{work.project.title}</h3>
          <p className={styles.text}>{work.project.text}</p>
          <ul className={styles.pills}>
            {work.project.pills.map(pill => (
              <li key={pill}>
                <RichText text={pill} />
              </li>
            ))}
          </ul>
        </div>
      </article>
    </section>
  )
}
