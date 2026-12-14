import React from 'react'
import '../Home.css'

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import OppCard from '../../../Components/OpportunityCard/OppCard';
import LinkMore from '../Category/LinkMore';
function OpportunitySection() {
    return (
        <div className='opp-section'>
            <Col xs={12} md={10} xl={9} className='main-card d-flex flex-column row-gap-40'>
                <Row className='title d-flex row-gap-3 justify-content-between'>
                    <Col md={4}>
                        <h3 className=''>Our Job Opprtunities</h3>
                    </Col>
                    <Col md={5}>
                        <p>Vestibulum sed dolor sed diam mollis maximus vel nec dolor. Donec varius purus et eleifend porta.</p>
                    </Col>
                </Row>
                <Row className='row-gap-5 d-flex flex-column flex-sm-row'>
                    <OppCard image="/Articula/images/Opp Images.png" title="Featured" bgcolor="var(--success-100)" color="var(--success-700) " money="$300" desc="System Analysis" experience="2 Years of experience" prop1="Part Time" prop2="Sinor" prop3="Full Time"/>
                    <OppCard image="/Articula/images/Opp Images (1).png" title="Urgent" bgcolor="var(--primary-100)" color="var(--primary-700) " money="$400~900" desc="Frontend Developer (React / Nextjs)" experience="+5 Years of experience " prop1="Fulltime" prop2="Sinor" prop3="Full Time"/>
                    <OppCard image="/Articula/images/Opp Images.png" title="Featured" bgcolor="var(--success-100)" color="var(--success-700) " money="$300~500" desc="UI/UX Designer" experience="2 Years of experience" prop1="Part Time" prop2="Begginer" prop3="Full Time"/>
                    <OppCard image="/Articula/images/Opp Images (2).png" title="Featured" bgcolor="var(--success-100)" color="var(--success-700) " money="$450" desc="ASP Backend Developer" experience="+3 Years of experience" prop1="Part Time" prop2="Mid-Senior" prop3="Full Time"/>
                </Row>
                <LinkMore title="We have more job Opportunities" linkname="Browse All" path="/jobs" />

            </Col>
        </div>
    )
}

export default OpportunitySection
