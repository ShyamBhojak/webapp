import React, { useEffect, useState } from 'react'
import Carousel from './Carousel'
import Card from './Card'
import Footer from '../components/Footer'
// import Navbar from '../components/Navbar'


export default function Home() {
    const [foodCategory,setFoodCategory] = useState([])
    const [foodData, setFoodData] = useState([])
    const loadData = async()=>{
        let response = await fetch("http://localhost:5000/api/fooddata",{
            method:"POST",
            headers:{
                'Content-Type':'application/json'
            }
        })

        response = await response.json()
        setFoodData(response[0])
        setFoodCategory(response[1])
        // console.log(response[0],response[1])
    }
    useEffect(() => {
        loadData()
    },[])
    return (
        <>
            <Carousel />
            <div className='container'>
                {
                    foodCategory != [] ? foodCategory.map((data) => {
                        return(
                            <div>{data.CategoryName}</div>
                        )
                    }):""
                } 
                <Card />
            </div>
            <Footer />
        </>
    )
}
