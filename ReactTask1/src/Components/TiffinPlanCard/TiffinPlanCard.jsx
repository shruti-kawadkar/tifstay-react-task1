import React from 'react'
import styles from './TiffinPlanCard.module.css'
const TiffinPlanCard = ({providerName, mealType, plans, rating}) => {
  return (
    <div className={styles.planCard}>
      <h2>{providerName}</h2>
      <p className={mealType==="veg"?styles.veg:styles.nonveg}>{mealType}</p>
      <p>Rating: {rating}</p>
      <div className={styles.plans}>
        {plans.map((plan, index)=>(
          <div key={index}
          className={styles.planChip}>
            {plan.type} Rs{plan.price}
        </div>
        ))}
      </div>
    </div>
  )
}

export default TiffinPlanCard