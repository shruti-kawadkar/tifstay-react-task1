import React from 'react'
import styles from './Navbar.module.css'
const Navbar = ({activePage}) => {
  return (
    <div className={styles.navbarContainer}>
    <div>
      <h1 id={styles.logo}>Tifstay</h1>
      </div>
      <div className={styles.linkContainer}>
        <ul>
          <li><a href='#'><span
            className={
              activePage==="Home"?styles.active:styles.link
            }
            >
            Home
            
            </span></a></li>
          <li><a href='#'>
            <span
              className={
              activePage==="PGs"?styles.active:styles.link
            }
            >
            PGs
            </span></a></li>
          <li><a href='#'>
            <span
               className={
              activePage==="Tiffins"?styles.active:styles.link
               }
               >
            Tiffins
            </span></a></li>
        </ul>
      </div>
       <div className={styles.servicesContainer}>
        <button>List Your Services</button>
       </div>
    </div>
  )
}

export default Navbar