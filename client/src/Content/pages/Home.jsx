"use client"
import React, { useEffect } from 'react'
import Fact from '../Components/Fact'
import About from '../Components/About'
import Features from '../Components/Features'
import Book from '../Components/Book'
import BookSlider from '../Components/BookSlider'
import Testimonial from '../Components/Testimonial'
import CategorySlider from '../Components/CategorySlider'

import { getCategory } from "../Redux/ActionCreartors/CategoryActionCreators"
import { getSubcategory } from "../Redux/ActionCreartors/SubcategoryActionCreators"
import { getPublisher } from "../Redux/ActionCreartors/PublisherActionCreators"
import { getBook } from "../Redux/ActionCreartors/BookActionCreators"
import { useDispatch, useSelector } from 'react-redux'
import Link from 'next/link'
import { getBanner } from '../Redux/ActionCreartors/BannerActionCreators'

export default function Home() {
    const BookStateData      = useSelector((state) => state.BookStateData)
    const CategoryStateData  = useSelector((state) => state.CategoryStateData)
    const SubcategoryStateData = useSelector((state) => state.SubcategoryStateData)
    const PublisherStateData = useSelector((state) => state.PublisherStateData)
    const BannerStateData    = useSelector((state) => state.BannerStateData)
    const dispatch = useDispatch()

    useEffect(() => { dispatch(getCategory()) },    [])
    useEffect(() => { dispatch(getSubcategory()) }, [])
    useEffect(() => { dispatch(getPublisher()) },   [])
    useEffect(() => { dispatch(getBook()) },        [])
    useEffect(() => { dispatch(getBanner()) },      [])

    return (
        <>
            {/* ── Carousel ── all height/style is in style.css, NOT inline ── */}
            <div id="carouselId" className="carousel slide" data-bs-ride="carousel" data-bs-interval="6000">
                <ol className="carousel-indicators">
                    {BannerStateData.map((_, index) => (
                        <li
                            key={index}
                            data-bs-target="#carouselId"
                            data-bs-slide-to={index}
                            className={index === 0 ? "active" : ""}
                            aria-current={index === 0 ? "true" : undefined}
                            aria-label={`Slide ${index + 1}`}
                        />
                    ))}
                </ol>

                <div className="carousel-inner" role="listbox">
                    {BannerStateData.map((item, index) => (
                        <div key={index} className={`carousel-item${index === 0 ? " active" : ""}`}>
                            <img
                                src={item.pic}
                                alt={item.title || `Banner ${index + 1}`}
                                loading={index === 0 ? "eager" : "lazy"}
                            />
                            <div className="carousel-caption">
                                <div className="container carousel-content text-center">
                                    <div className="carousel-badge animated fadeInUp">
                                        <i className="fa-solid fa-feather me-2" />
                                        Curated Literary Sanctuary
                                    </div>
                                    <h1 className="mb-3 animated fadeInRight text-capitalize carousel-title">
                                        {item.title}
                                    </h1>
                                    <p className="carousel-subtitle animated fadeInUp d-none d-md-block">
                                        Discover timeless classics, modern masterpieces, rare editions, and instant e-books delivered right to your door.
                                    </p>
                                    <div className="carousel-actions animated fadeInUp">
                                        <Link href="/shop">
                                            <button
                                                type="button"
                                                className="btn btn-primary rounded-pill carousel-content-btn2"
                                            >
                                                <span>Explore Shop</span>
                                                <i className="fa-solid fa-arrow-right ms-2" />
                                            </button>
                                        </Link>
                                        <Link href="/about" className="d-none d-sm-inline-block">
                                            <button
                                                type="button"
                                                className="btn btn-outline-light rounded-pill carousel-content-btn-sec"
                                            >
                                                <span>Our Story</span>
                                            </button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <button className="carousel-control-prev" type="button" data-bs-target="#carouselId" data-bs-slide="prev" aria-label="Previous Slide">
                    <span className="carousel-control-prev-icon" aria-hidden="true" />
                    <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselId" data-bs-slide="next" aria-label="Next Slide">
                    <span className="carousel-control-next-icon" aria-hidden="true" />
                    <span className="visually-hidden">Next</span>
                </button>
            </div>
            {/* ── Carousel End ── */}

            <Fact />
            <CategorySlider title="Category"    data={CategoryStateData.filter(x => x.active)} />
            <About title="Home" />
            <CategorySlider title="Subcategory" data={SubcategoryStateData.filter(x => x.active)} />
            <Features />

            {CategoryStateData.filter(x => x.active).map((item) => {
                const books = BookStateData.filter(x => {
                    if (!x.active) return false
                    const cat = x.Category || x.category
                    if (!cat) return false
                    if (typeof cat === "object") return cat.name === item.name || cat._id === item._id
                    if (typeof cat === "string") return cat === item._id?.toString()
                    return false
                }).slice(0, 6)

                return <Book key={item._id || item.name} title={item.name} data={books} />
            })}

            <BookSlider data={BookStateData.filter(x => x.active)} />
            <CategorySlider title="Publisher" data={PublisherStateData.filter(x => x.active)} />
            <Testimonial />
        </>
    )
}