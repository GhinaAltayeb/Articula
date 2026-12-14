import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import TopWriterCard from '../../../Components/TopWriterCard/TopWriterCard';
import LinkMore from '../Category/LinkMore';

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/grid';
import 'swiper/css/navigation';


// import required modules
import { Navigation } from 'swiper/modules';

function TopWriterSection() {
    return (
        <div className='top-writer-section'>
            <Col md={10} xl={9} className='main-card d-flex flex-column row-gap-40'>
                <Row>
                    <Col className='text-center title' md={12}>
                        <h3>Top Writers</h3>
                    </Col>
                </Row>
                <Row>
                    <Col className=''  md={12}>
                    <Swiper
                        cssMode={true}
                        navigation={true}
                        modules={[Navigation]} 
                        slidesPerView={5}
                        spaceBetween={20}
                        breakpoints={{
                            0: {
                                slidesPerView: 1.5,
                                spaceBetween: 20,
                            },
                            400: {
                                slidesPerView: 2,
                                spaceBetween: 30,
                            },
                            640: {
                                slidesPerView: 3,
                                spaceBetween: 20,
                            },
                            768: {
                                slidesPerView: 4,
                                spaceBetween: 20,
                            },
                            1024: {
                                slidesPerView: 5,
                                spaceBetween: 20,
                            },
                        }}               
                        grid={{
                            column:5,
                        }}
                        className="mySwiper"
                    >
                        <SwiperSlide>
                            <TopWriterCard details={{
                                image:"/Articula/images/topwriter1.png",
                                title:"Devon Lane",
                                desc:"Finance Expert",
                                rate:"4.6",
                                number:"30"
                            }}/>
                        </SwiperSlide>
                        <SwiperSlide>
                            <TopWriterCard details={{
                                image:"/Articula/images/topwriter2.png",
                                title:"Darrell Steward",
                                desc:"Digital Product",
                                rate:"4.9",
                                number:"17"
                            }}/>
                        </SwiperSlide>
                        <SwiperSlide>
                            <TopWriterCard details={{
                                image:"/Articula/images/topwriter3.png",
                                title:"Jane Cooper",
                                desc:"UI/UX Designer",
                                rate:"4.8",
                                number:"5"
                            }}/>
                        </SwiperSlide>
                        <SwiperSlide>
                            <TopWriterCard details={{
                                image:"/Articula/images/topwriter4.png",
                                title:"Albert Flores",
                                desc:"Managment",
                                rate:"4.7",
                                number:"13"
                            }}/>
                        </SwiperSlide>
                        <SwiperSlide>
                            <TopWriterCard details={{
                                image:"/Articula/images/topwriter5.png",
                                title:"Kathryn Murphy",
                                desc:"Lead Developer",
                                rate:"4.2",
                                number:"41"
                            }}/>
                        </SwiperSlide>
                        <SwiperSlide>
                            <TopWriterCard details={{
                                image:"/Articula/images/topwriter5.png",
                                title:"Kathryn Murphy",
                                desc:"Lead Developer",
                                rate:"4.2",
                                number:"41"
                            }}/>
                        </SwiperSlide>
                        </Swiper>
                    </Col>
                </Row>
                <LinkMore title="Thousands of users waiting for a Articles. Start writing & earning now!." linkname="Become an Author" path="/" />

            </Col>
        </div>
    )
}

export default TopWriterSection
