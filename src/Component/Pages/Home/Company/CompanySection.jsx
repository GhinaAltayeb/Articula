import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import CompanyCard from '../../../Components/CompanyCard/CompanyCard';
import FunFactCard from '../../../Components/FunFactCard/FunFactCard';
function CompanySection(props) {
    return (
        <div className={`companies-section ${props.classname ? "fun-border" : ""}`}>
            <Container className=' d-flex flex-column row-gap-40 mb-8'>
                <Row className='row-gap-4'> 
                    <Col className='d-flex flex-column justify-content-center' md={4}>
                        <h5>{props.title}</h5>
                        <p className='col-md-10'>{props.desc}</p>
                    </Col>
                    <Col md={8} className='d-flex flex-wrap'>
                        <Row className='row-gap-3'>
                            <CompanyCard image="/Articula/images/company1.png"/>
                            <CompanyCard image="/Articula/images/company2.png"/>
                            <CompanyCard image="/Articula/images/company3.png"/>
                            <CompanyCard image="/Articula/images/company4.png"/>
                            <CompanyCard image="/Articula/images/company5.png"/>
                            <CompanyCard image="/Articula/images/company6.png"/>
                            <CompanyCard image="/Articula/images/company7.png"/>
                            <CompanyCard image="/Articula/images/company8.png"/>
                        </Row>
                    </Col>
                </Row>
            </Container>
            

            <div className= { `${props.classname ? "" :"d-none" }`}>
            <Container >
                <Row className='fun-fact'>
                    <FunFactCard details={{
                        image:"/Articula/images/funfact1.png",
                        number:"67.1k",
                        text:"Students"
                    }}/>
                    <FunFactCard details={{
                        image:"/Articula/images/funfact2.png",
                        number:"26k",
                        text:"Certified Instructor"
                    }}/>
                    <FunFactCard details={{
                        image:"/Articula/images/funfact3.png",
                        number:"72",
                        text:"Country Language"
                    }}/>
                    <FunFactCard details={{
                        image:"/Articula/images/funfact4.png",
                        number:"99.9%",
                        text:"Success Rate"
                    }}/>
                    <FunFactCard details={{
                        image:"/Articula/images/funfact5.png",
                        number:"57",
                        text:"Trusted Companies"
                    }}/>
                </Row>
            </Container>
            </div>
        </div>
    )
}

export default CompanySection
