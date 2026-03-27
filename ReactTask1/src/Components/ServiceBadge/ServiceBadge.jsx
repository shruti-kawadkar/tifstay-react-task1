import React from 'react'
import styles from './ServiceBadge.module.css'

const ServiceBadge = ({label, type}) => {
  return (
    <div
    className={
      type==="hostel"?styles.hostel:styles.tiffin
    }
    >{label}</div>
  )
}

export default ServiceBadge