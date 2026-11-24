import styles from './Logo.module.scss'

interface LogoProps {
  size?: 'sm' | 'lg'
}

export default function Logo({ size = 'sm' }: LogoProps) {
  return (
    <span className={`${styles.logo} ${size === 'lg' ? styles.lg : ''}`}>
      <span className={styles.tile} aria-hidden="true">
        <svg viewBox="0 0 16 16" fill="none">
          <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className={styles.wordmark}>
        julian<span className={styles.lr}>lr</span>
      </span>
    </span>
  )
}
