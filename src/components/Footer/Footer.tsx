import useLanguage from '../../hooks/useLanguage'
import styles from './Footer.module.scss'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span>{t.footer.copyright}</span>
        <span>{t.footer.built}</span>
      </div>
    </footer>
  )
}
