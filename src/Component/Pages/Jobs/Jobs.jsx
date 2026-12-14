import React, { useEffect } from 'react'
import NavbarComp from '../../Navbar/NavbarComp'
import BreadCrumb from '../../Components/BreadCrumb/BreadCrumb'
import Footer from '../../Layout/Footer/Footer'
import Hero from '../../Hero/Hero'
import { MainBtn, MainLink } from '../../Components/Button/MainBtn'
import './Jobs.css'
import Motive from './Motive/Motive'
import Benefit from './Benefit/Benefit'
import Position from './Position/Position'
function Jobs() {
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    })
    return (
        <div className='jobs'>
            <NavbarComp/>
            <BreadCrumb  details={{
                current:"Jobs",
                prev:"Home",
                currentPath:"/jobs",
                prevPath:"/"
            }}/>
            <Hero details={{
                    backimage:"/Articula/images/jobshero.png",
                    subTitle:"Join the most incredible & creative team.",
                    paragraph:"Proin gravida enim augue, dapibus ultrices eros feugiat et. Pellentesque bibendum orci felis, sit amet efficitur felis lacinia ac. Mauris gravida justo ac nunc consectetur.",
                    firstwidth:"6",
                    secondwidth:"6"
                }}>
                <MainLink classname="main-btn-2" title="View Open Positions" />
            </Hero>
            <Motive/>
            <Benefit/>
            <Position/>
            <Footer/>
        </div>
    )
}

export default Jobs
