import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import BranchCard from '../../../Components/BranchCard/BranchCard';

function Branches() {
    return (
        <div className='branches'>
            <Container className=' d-flex flex-column row-gap-40'>
                <Row>
                    <Col className='title d-flex flex-column align-items-center text-center' md={12}>
                        <h3>Our branches all over the world.</h3>
                        <p className='col-md-5'>Phasellus sed quam eu eros faucibus cursus. Quisque mauris urna, imperdiet id leo quis, luctus auctor nisi. </p>
                    </Col>
                </Row>
                <Row className='row-gap-4'>
                    <BranchCard details={{
                        image:"/Articula/images/branch1.png",
                        subtitle:"mAIN BRANCHE",
                        title:"Damascus, Syria",
                        paragraph1:"Lorem Ipsum doller",
                        paragraph2: " Duis aute irure, No. 6548"
                    }}/>
                    <BranchCard details={{
                        image:"/Articula/images/branch2.jpg",
                        title:"Amman, Jordan",
                        paragraph1:"Lorem Ipsum doller",
                        paragraph2: " Duis aute irure, No. 6548"
                    }}/>
                    <BranchCard details={{
                        image:"/Articula/images/branch3.jpg",
                        title:"Istanbul, Turkey",
                        paragraph1:"Lorem Ipsum doller",
                        paragraph2: " Duis aute irure, No. 6548"
                    }}/>
                    <BranchCard details={{
                        image:"/Articula/images/branch4.jpg",
                        title:"Dubai. UAE",
                        paragraph1:"Lorem Ipsum doller",
                        paragraph2: " Duis aute irure, No. 6548"
                    }}/>
                    
                </Row>
            </Container>
        </div>
    )
}

export default Branches
