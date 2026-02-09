import React from 'react'
import Header from '../Components/Home/Header'
import Slider from '../Components/Main/Slider'
import Devices from '../Components/Home/Devices'
import Banner from '../Components/Main/Banner'
import Questions from '../Components/Main/Questions'
import Plan from '../Components/Main/Plan'
import Footer from '../Components/Main/Footer'

const Home = () => {
  return (
    <div>
      <Header/>
      <Slider/>
      <Devices/>
      <Questions/>
      <Plan/>
      <Banner/>
      <Footer/>
    </div>
  )
}

export default Home