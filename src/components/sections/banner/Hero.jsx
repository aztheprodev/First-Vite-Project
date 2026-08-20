import React from 'react'
import HeroPic from '../../../assets/images/hero-illustration.png'

const Hero = () => {
  return (
    <section class="hero">
            <div class="container">
                
                <div class="hero-text">
                <h1>Lessons and insights <br/><span>from 8 years</span></h1>

                <p>Where to grow your business as a photographer: site or social media?</p>

                <a href="#" class="hero-btn">Register</a>
                </div>

                <div class="hero-image">
                    <img src={HeroPic} alt=""/>
                </div>

            </div>
        </section>
  )
}

export default Hero
