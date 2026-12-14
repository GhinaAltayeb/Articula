import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';
import Col from 'react-bootstrap/Col';
import './OppCard.css'

import { IoTimeOutline } from "react-icons/io5";
import { FiBarChart } from "react-icons/fi";

function OppCard(props) {
    return (
        <>
            <Col xs={12} sm={6}>
                <Card className=" opp-card d-flex flex-column flex-md-row" style={{  }}>
                    <Col xs={12} md={4}>
                        <Card.Img className='h-100' src={props.image} />
                    </Col>
                    <Col xs={12} md="8 pt-2 pb-2">
                        <Card.Body className="ps-4 pe-4  d-flex flex-column gap-2">
                            <Card.Title className='d-flex justify-content-between'>
                                <div style={{backgroundColor: props.bgcolor , color: props.color}}>{props.title}</div>
                                <p className='mb-0'>{props.money} <span>/ Month</span></p>
                            </Card.Title>
                            <Card.Text>
                                {props.desc}
                            </Card.Text>
                            <p className='exp'>{props.experience}</p>
                        </Card.Body>
                        <ListGroup className="list-group-flush">
                            <ListGroup.Item className="ps-4 ps-4 ps-lg-5 pe-lg-5 d-flex flex-column flex-md-row row-gap-3 justify-content-between align-items-md-center">
                                <div className='d-flex gap-2 align-items-center'><img src="/Articula/images/parttime.png" alt="" />{props.prop1}</div>
                                <div className='d-flex gap-2 align-items-center'><FiBarChart style={{color:"var(--error-500)"}} /> {props.prop2}</div>
                                <div className='d-flex gap-2 align-items-center'><IoTimeOutline style={{color:"#23BD33"}} /> {props.prop3}</div>
                            </ListGroup.Item>
                        </ListGroup>
                    </Col>
                </Card>
            </Col>
        </>
    )
}

export default OppCard
