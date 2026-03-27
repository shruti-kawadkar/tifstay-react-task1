import React from 'react'
import styles from './Footer.module.css'
const Footer = () => {
  return (
    <div className={styles.footer}>
      <h2 className={styles.footerLogo}>Tifstay</h2>
      <div className={styles.footerLink}>
        <span>Home</span>
        <span>PGs</span>
        <span>Tiffins</span>
      </div>

      <p className={styles.copy}>&copy; 2026 Tifstay. All rights reserved</p>


    </div>
  )
}

export default Footer