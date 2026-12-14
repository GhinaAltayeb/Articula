import React from 'react'
import '../Home.css'

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import CatCard from '../../../Components/CategoryCard/CatCard';
import LinkMore from './LinkMore';
function CategorySection() {
    return (
        <div className='category-section'>
            <Container className=' d-flex flex-column row-gap-40'>
                <Row>
                    <Col className='title text-center' md={12}>
                    <h3>Browse top category</h3>
                    </Col>
                </Row>
                <Row className='row-gap-4'>
                    <CatCard details={{
                        image:"/Articula/images/Cpu.png" ,
                        bgcolor:"var(--light-purple)",
                        title:"Label",
                        number:"63,476 Articles"
                    }} />
                    <CatCard details={{
                        image:"/Articula/images/Handshake.png" ,
                        bgcolor:"var(--success-100)",
                        title:"Business",
                        number:"52,822 Articles"
                    }}/>
                    <CatCard details={{
                        image:"/Articula/images/CreditCard.png" ,
                        bgcolor:"var(--warning-100)",
                        title:"Finance & Accounting",
                        number:"33,841 Articles"
                    }}/>
                    <CatCard details={{
                        image:"/Articula/images/ChartBarHorizontal.png",
                        bgcolor:"var(--error-100)",
                        title:"IT & Software",
                        number:"22,649 Articles" 
                    }}/>
                    <CatCard details={{
                        image:"/Articula/images/BugDroid.png",
                        imgbgcolor:"var(--orange) !important",
                        bgcolor:"white",
                        title:"Personal Development",
                        number:"20,126 Articles" 
                    }}/>
                    <CatCard details={{
                        image:"/Articula/images/Receipt.png",
                        bgcolor:"var(--grey-50)",
                        title:"Office Productivity",
                        number:"13,932 Articles"
                    }} />
                    <CatCard details={{
                        image:"/Articula/images/MegaphoneSimple.png",
                        bgcolor:"var(--light-purple)",
                        title:"Marketing",
                        number:"12,068 Articles" 
                    }}/>
                    <CatCard details={{
                        image:"/Articula/images/Camera.png",
                        bgcolor:"var(--grey-50)",
                        title:"Photography & Video",
                        number:"6,196 Articles" 
                    }}/>
                </Row>
                <LinkMore title="We have more category & subcategory." linkname="Browse All" path="/category" />
            </Container>
        </div>
    )
}

export default CategorySection
