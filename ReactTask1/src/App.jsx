import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import ServiceBadge from './Components/ServiceBadge/ServiceBadge'
import PGCard from './Components/PGCard/PGCard'
import TiffinPlanCard from './Components/TiffinPlanCard/TiffinPlanCard'
import Footer from './Components/Footer/Footer'


const App = () => {
  return (
    <div>

      <Navbar activePage="Home"/>
      <h1 id='heading'>Tifstay</h1>
      <ServiceBadge label="wifi" type="hostel"/>
       <ServiceBadge label="Lunch" type="tiffin"/>
       <h1 sty>PG Cards</h1>
       <div className='container'>
       <PGCard
       pgName="Sparkle PG"
       location="Manish Nagar"
       pricePerMonth={5000}
       roomType="Single"
       amenities={["wifi","AC"]}
       rating={4}
       isAvailable={true}
       />

       <PGCard
       pgName="Dream PG"
       location="Ujwal Nagar"
       pricePerMonth={6000}
       roomType="Double"
       amenities={["wifi","AC","Laundry"]}
       rating={4.5}
       isAvailable={false}
       />

       <PGCard
       pgName="HomeStay"
       location="Nandanvan"
       pricePerMonth={8500}
       roomType="Triple"
       amenities={["wifi","AC","Parking","Laundry"]}
       rating={4}
       isAvailable={true}
       />

       </div>
       <h1>Tiffin Providers</h1>
       <div className='container'>
       
       <TiffinPlanCard
          providerName="Taste Tffin"
          mealType="veg"
          plans={[
            {type: "daily", price: 100},
             {type: "monthly", price: 2500}
          ]}
          rating={4}
        />

         <TiffinPlanCard
          providerName="yummyHall"
          mealType="nonveg"
          plans={[
            {type: "daily", price: 200},
             {type: "monthly", price: 2000}
          ]}
          rating={3.5}
        />

          <TiffinPlanCard
          providerName="FoodLove"
          mealType="veg"
          plans={[
            {type: "daily", price: 300},
             {type: "monthly", price: 3000}
          ]}
          rating={4.2}
        />
        </div>

        <Footer />
    </div>
  )
}

export default App