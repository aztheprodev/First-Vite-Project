import React from 'react'
import Logo from '../../../assets/images/icon.png'
import './navbar.css'

const Navbar = () => {
  return (
    <header>
        <div class="container">
            <a href="#" class="logo">
                <img src={Logo} alt="Nexcent"/>
                Nexcent
            </a>

            <nav>
                <a href="#">Home</a>
                <a href="#">Feature</a>
                <a href="#">Community</a>
                <a href="#">Blog</a>
                <a href="#">Pricing</a>
                <a href="#" class="register-btn">Register Now</a>
                
            </nav>
        </div>
    </header>
  )
}

export default Navbar
