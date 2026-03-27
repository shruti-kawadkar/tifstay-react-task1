import React from 'react'
import ServiceBadge from '../ServiceBadge/ServiceBadge'
import styles from './PGCard.module.css'

const PGCard = ({pgName, location,  pricePerMonth, roomType, amenities, rating, isAvailable}) => {
  return (
    <div className={styles.pgContainer}>
      
      <h2>{pgName}</h2>
      <p>{location}</p>
      <p>{pricePerMonth}</p>
      <p>{roomType}</p>
        <div className={styles.amenities}>
          {
            amenities.map((item,index)=>(
              <ServiceBadge key={index} label={item} type="hostel"   />        
             ))
          }
          
          
        </div>
      <p>{rating}</p>
      <p className={isAvailable?styles.available:styles.full}>{isAvailable?"Available":"Full"}</p>

    </div>
  )
}

export default PGCard