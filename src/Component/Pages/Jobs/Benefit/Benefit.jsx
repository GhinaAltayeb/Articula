import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import CatCard from '../../../Components/CategoryCard/CatCard';
function Benefit() {
    const cards=[{
        image:"/Articula/images/benefit1.png" ,
        bgcolor:"var(--primary-100)",
        title:"Healthy Food & Snacks",
    },
    {
        image:"/Articula/images/benefit2.png" ,
        bgcolor:"var(--secondary-100)",
        title:"Personal Career Growth",
    },
    {
        image:"/Articula/images/benefit3.png" ,
        bgcolor:"var(--success-100)",
        title:"Personal Career Growth",
    },
    {
        image:"/Articula/images/benefit4.png" ,
        bgcolor:"var(--warning-100)",
        title:"Personal Career Growth",
    },
    {
        image:"/Articula/images/benefit5.png" ,
        bgcolor:"var(--success-100)",
        title:"Personal Career Growth",
    },
    {
        image:"/Articula/images/benefit6.png" ,
        bgcolor:"var(--warning-100)",
        title:"Personal Career Growth",
    },
    {
        image:"/Articula/images/benefit7.png" ,
        bgcolor:"var(--grey-50)",
        title:"Personal Career Growth",
    },
    {
        image:"/Articula/images/benefit8.png" ,
        bgcolor:"var(--secondary-100)",
        title:"Personal Career Growth",
    }]
    return (
        <div>
            <div className='category-section benefit-section'>
                <Container className=' d-flex flex-column row-gap-40'>
                    <Row>
                        <Col className='title text-center' md={12}>
                            <h3>Our Perks & Benefits</h3>
                        </Col>
                    </Row>
                    <Row className='row-gap-4'>
                        {cards.map((item,index)=>(
                            <CatCard key={index} details={item} classname="benefit-div" />
                        ))}
                    </Row>
                </Container>
            </div>
        </div>
    )
}

export default Benefit
