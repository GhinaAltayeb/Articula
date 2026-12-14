import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';

import OppCard from '../../../Components/OpportunityCard/OppCard';
function Position() {
    return (
        <div className='position-section'>
            <Container className=' d-flex flex-column row-gap-40'>
                <Col className='main-card d-flex flex-column row-gap-40'>
                    <Row className='title d-flex justify-content-center text-center'>
                            <h3 className=''>Our all open positions (04)</h3>
                    </Row>
                    <Row className='row-gap-5 d-flex flex-column flex-sm-row'>
                        <OppCard image="/Articula/images/Opp Images.png" title="Featured" bgcolor="var(--success-100)" color="var(--success-700) " money="$300" desc="System Analysis" experience="2 Years of experience" prop1="Part Time" prop2="Sinor" prop3="Full Time"/>
                        <OppCard image="/Articula/images/Opp Images (1).png" title="Urgent" bgcolor="var(--primary-100)" color="var(--primary-700) " money="$400~900" desc="Frontend Developer (React / Nextjs)" experience="+5 Years of experience " prop1="Fulltime" prop2="Sinor" prop3="Full Time"/>
                        <OppCard image="/Articula/images/Opp Images.png" title="Featured" bgcolor="var(--success-100)" color="var(--success-700) " money="$300~500" desc="UI/UX Designer" experience="2 Years of experience" prop1="Part Time" prop2="Begginer" prop3="Full Time"/>
                        <OppCard image="/Articula/images/Opp Images (2).png" title="Featured" bgcolor="var(--success-100)" color="var(--success-700) " money="$450" desc="ASP Backend Developer" experience="+3 Years of experience" prop1="Part Time" prop2="Mid-Senior" prop3="Full Time"/>
                    </Row>
                </Col>
            </Container>
        </div>
    )
}

export default Position
