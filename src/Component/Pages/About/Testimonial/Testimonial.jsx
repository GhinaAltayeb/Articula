/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import TestiCard from '../../../Components/TestiCard/TestiCard';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Grid } from 'swiper/modules';
import 'swiper/css/pagination';
import 'swiper/css/grid';

function Testimonial() {
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false)
    const [testData, setTestData] = useState([])

    useEffect(() => {
        setLoading(true)

        fetch('https://tamkeen-dev.com/api/testimonials', {
            headers: {
                'Content-Type': 'application/json'
            }
        })
            .then(response => {
                if (!response.ok) {
                    return response.json().then(serverError => {
                        throw new Error(serverError.message)
                    })
                }
                return response.json()
            })
            .then(data => {
                console.log(data)
                setTestData(data)
            })
            .catch(err => {
                setError(err.message)
            })
            .finally(() => {
                setLoading(false)
                console.log("fetch ended")
            })
    }, [])


    return (
        <div className='testimonial'>
            <Container className=''>
                <Row className='row-gap-5 position-relative'>
                    { loading && (
                        <div className='w-10 d-flex justify-content-center align-items-center'>
                            <span className="loader"></span>
                        </div>
                    )}

                    <Swiper
                        slidesPerView={3}
                        spaceBetween={30}
                        grabCursor={true}
                        pagination={{
                            clickable: true,
                        }}
                        modules={[Pagination]}
                        breakpoints={{
                            0: {
                                slidesPerView: 1,
                                spaceBetween: 20,
                            },
                            550: {
                                slidesPerView: 2,
                                spaceBetween: 10,
                            },
                            640: {
                                slidesPerView: 2,
                                spaceBetween: 20,
                            },
                            768: {
                                slidesPerView: 2,
                                spaceBetween: 20,
                            },
                            1024: {
                                slidesPerView: 3,
                                spaceBetween: 20,
                            },
                        }}
                        className="TestiSwiper"
                    >
                        {testData?.map((item, index) => (
                            <SwiperSlide>
                                <TestiCard details={{
                                    text: item.body,
                                    author: item.full_name,
                                    rate: item.rating,
                                    image: item.image,
                                    // work: "CEO of ",
                                    // span: "Microsoft",
                                }} />
                            </SwiperSlide>
                        ))}
                        {/* <SwiperSlide>
                            <TestiCard details={{
                                text: "Eduguard fit us like a glove. Their team curates fresh, up-to-date courses from their marketplace and makes them available to customers.",
                                author: "Sundar Pichai",
                                work: "Chief Chairman of  ",
                                span: " Google",
                            }} />
                        </SwiperSlide>
                        <SwiperSlide>
                            <TestiCard details={{
                                text: "Edugaurd responds to the needs of the business in an agile and global manner. It’s truly the best solution for our employees and their careers.",
                                author: "Satya Nadella",
                                work: "CEO of ",
                                span: "Microsoft",
                            }} />
                        </SwiperSlide>
                        <SwiperSlide>
                            <TestiCard details={{
                                text: "In total, it was a big success, I would get emails about what a fantastic resource it was.",
                                author: "Ted Sarandos",
                                work: "Chief Executive Officer of ",
                                span: "Netflix",
                            }} />
                        </SwiperSlide>
                        <SwiperSlide>
                            <TestiCard details={{
                                text: "In total, it was a big success, I would get emails about what a fantastic resource it was.",
                                author: "Ted Sarandos",
                                work: "Chief Executive Officer of ",
                                span: "Netflix",
                            }} />
                        </SwiperSlide> */}

                    </Swiper>




                </Row>
            </Container>
        </div>
    )
}

export default Testimonial
