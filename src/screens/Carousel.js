import React from 'react'

export default function Carousel() {
    return (
        <div style={{ "margin": "15px" }}>
            <div id="carouselExampleIndicators" class="carousel slide" data-bs-ride="carousel" style={{objectFit: "contain !important"}}>
                <div class="carousel-indicators">
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
                </div>
                <div class="carousel-inner" style={{ "maxHeight": "40rem" }}>
                    <div className='carousel-caption' style={{ "zIndex": "10"}}>
                        <form class="d-flex">
                            <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
                            <button class="btn btn-outline-success" type="submit">Search</button>
                        </form>
                    </div>
                    <div class="carousel-item active">
                        <img src="https://t3.ftcdn.net/jpg/12/13/10/92/360_F_1213109270_m5jD4GpwZoHd2vtfM9gSpbm6ITnHzvFh.jpg" style={{ filter: "brightness(30%)" }} class="d-block w-100" alt="..." />
                    </div>
                    <div class="carousel-item">
                        <img src="https://ik.imagekit.io/munchery/blog/tr:w-768/indian-vegetarian-cooking-favorite-no-meat-dishes-you-can-make-at-home.jpeg" style={{ filter: "brightness(30%)" }} class="d-block w-100" alt="..." />
                    </div>
                    <div class="carousel-item">
                        <img src="https://theindia3.restaurant/wp-content/uploads/2024/04/indian-veg-food.webp" style={{ filter: "brightness(30%)" }} class="d-block w-100" alt="..." />
                    </div>
                </div>
                <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
                    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span class="visually-hidden">Previous</span>
                </button>
                <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
                    <span class="carousel-control-next-icon" aria-hidden="true"></span>
                    <span class="visually-hidden">Next</span>
                </button>
            </div>
        </div>
    )
}
