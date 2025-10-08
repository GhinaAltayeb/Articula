import { MdOutlineCalendarMonth } from "react-icons/md";
import { CgProfile } from "react-icons/cg";
import './ArticleCard.css'

import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';
import Col from 'react-bootstrap/Col';

function ArticleCard(props) {
    return (
        <>
            <Col>
                <Card className="article-card" style={{}}>
                    <Card.Img variant="top" src={`https://tamkeen-dev.com${props.image}`} />
                    <div className='date d-flex align-items-center justify-content-center'>
                        <MdOutlineCalendarMonth />
                        5  Aug, 2025
                    </div>
                    <Card.Body className="ps-4">
                        {/* {props.tags?.map(tag => ( */}
                            <Card.Title style={{ backgroundColor: props.bgcolor, color: props.color }}>{props.tags[0]}</Card.Title>
                        {/* ))} */}

                        <Card.Text>
                            {props.desc}
                        </Card.Text>
                    </Card.Body>
                    <ListGroup className="list-group-flush">
                        <ListGroup.Item className="ps-4 d-flex align-items-center">
                            <CgProfile />
                            {props.author}
                        </ListGroup.Item>
                    </ListGroup>
                </Card>
            </Col>
        </>
    )
}

export default ArticleCard
