/* eslint-disable no-unused-vars */
import React from 'react'
import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';

import { MdOutlineCalendarMonth } from "react-icons/md";
import { CgProfile } from "react-icons/cg";
import { MainBtn, MainLink } from '../Button/MainBtn';

import './ArticleCardApi.css'
function ArticleCardApi({ details, onEditClick }) {
    const colors = [
        {
            bgcolor: "var(--primary-100)",
            color: "var(--primary-700)"
        },
        {
            bgcolor: "var(--secondary-100)",
            color: "var(--secondary-700)"
        },
        {
            bgcolor: "var(--success-100)",
            color: "var(--success-700)"
        },
        {
            bgcolor: "var(--error-100)",
            color: "var(--error-700)"
        }
    ]
    const { field_image: image, title, date, id, author, field_tags: tags } = details
    return (
        <Card data-id={id} className="article-card article-card-api" style={{}}>
            <Card.Img variant="top" src={`https://tamkeen-dev.com${image}`} style={{ height: "280px" }} />
            <div className='date d-flex align-items-center justify-content-center'>
                <MdOutlineCalendarMonth />
                {date}
            </div>
            <Card.Body className="ps-4">
                <div>
                    {
                        tags?.map((tag, index) => {
                            const colorIndex = index % colors.length;
                            const { bgcolor, color } = colors[colorIndex];
                            return <Card.Title className='card-title-badge' key={index} style={{ backgroundColor: bgcolor, color: color }}>{tag}</Card.Title>
                        })
                    }
                </div>

                <Card.Text dangerouslySetInnerHTML={{ __html: title }}>
                </Card.Text>
            </Card.Body>
            <ListGroup className="list-group-flush">
                <ListGroup.Item className="ps-4 d-flex justify-content-between align-items-center">
                    <div className=" d-flex align-items-center fs-3">
                        <CgProfile />
                        {author}
                    </div>
                    <div className='d-flex gap-3'>
                        <MainLink path={`/detailed-article?id=${id}`} title="View details" classname="main-btn-2" />
                        <MainBtn title="Edit" classname="main-btn-1" onClick={() => onEditClick(details)} />
                    </div>
                </ListGroup.Item>
            </ListGroup>
        </Card>
    )
}

export default ArticleCardApi
