import React from 'react'
import Carousel from './Carousel'
import Card from './Card'
import Footer from '../components/Footer'
// import Navbar from '../components/Navbar'


export default function Home() {
    return (
        <>
            <Carousel />
            <div className='container'>
                <Card />
                <Card />
                <Card />
            </div>
            <Footer />
        </>
    )
}
