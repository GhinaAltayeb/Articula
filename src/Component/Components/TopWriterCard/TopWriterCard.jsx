import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';
import './TopWriterCard.css'
import { MdStar } from "react-icons/md";

function TopWriterCard({details}) {
    const {image,title,desc,number,rate}=details
    return (
        <Card className='topwriter-card opp-card'>
            <Card.Img  variant="top" src={image} />
            <Card.Body>
                <Card.Title>
                    {title}
                </Card.Title>
                <Card.Text>
                    {desc}
                </Card.Text>
            </Card.Body>
            <ListGroup className="list-group-flush">
                <ListGroup.Item className="d-flex justify-content-between align-items-center">
                    <div className='d-flex gap-2 align-items-center'>
                        <MdStar />
                        <span>{rate}</span>
                    </div>
                    <div className='d-flex gap-2 align-items-center'>
                        <span>{number}</span>
                        Articles
                    </div>
                </ListGroup.Item>
            </ListGroup>
        </Card>
    )
}

export default TopWriterCard
