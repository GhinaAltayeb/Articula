/* eslint-disable no-unused-vars */
import Col from 'react-bootstrap/Col';
import Nav from 'react-bootstrap/Nav';
import Row from 'react-bootstrap/Row';
import Tab from 'react-bootstrap/Tab';
import Accordion from 'react-bootstrap/Accordion';
import { useEffect, useState } from 'react';
function Menu() {
    const [error, setError] = useState(null);
    const [error2, setError2] = useState(null);
    const [loading, setLoading] = useState(false);
    const [loading2, setLoading2] = useState(false);
    const [listItems, setListItems] = useState([
        // 'Nulla tempor odio ut fringilla',
        // 'Donec malesuada',
        // 'Quisque',
        // 'Toquam, in accumsan',
        // 'Ut sed orci',
        // 'Nullam non ante',
        // 'Phasellus',
        // 'Etiam eu libero elementum',
    ])
    const [faqData, setFaqData] = useState([]);
    useEffect(() => {
        setLoading(true)
        fetch('https://tamkeen-dev.com/api/terms/faq-category', {
            headers: {
                'Content-Type': 'application/json'
            }
        })
            .then(response => {
                if (!response.ok) {
                    return response.json().then(serverError => {
                        throw new Error(serverError.message || "Something went wrong")
                    })
                }
                return response.json()
            })
            .then(data => {
                // console.log(data)
                setListItems(data)
            })
            .catch(err => {
                setError(err.message)
            })
            .finally(() => {
                setLoading(false)
                console.log("fetch ended")
            })
    }, [])
    useEffect(() => {
        setLoading2(true)
        fetch('https://tamkeen-dev.com/api/faq-list', {
            headers: {
                'Content-Type': 'application/json'
            }
        })
            .then(response => {
                if (!response.ok) {
                    return response.json().then(serverError => {
                        throw new Error(serverError.message || "Something went wrong")
                    })
                }
                return response.json()
            })
            .then(data => {
                // console.log(data)
                setFaqData(data)
            })
            .catch(err => {
                setError2(err.message)
            })
            .finally(() => {
                setLoading2(false)
                console.log("fetch ended")
            })
    }, [])
    return (
        <Tab.Container id="left-tabs-example" defaultActiveKey="0">

            <div className='tab-grid row-gap-5 gap-4'>
                <Col className='position-relative'>
                    {loading && (
                        <div className="text-center py-5">
                            <div className="w-10 faq-loader d-flex justify-content-center align-items-center">
                                <span className="loader"></span>
                            </div>
                        </div>
                    )}

                    {error && (
                        <div className="alert alert-danger text-center fs-3">
                            {error}
                        </div>
                    )}

                    {listItems?.length > 0 && (
                        (<Nav variant="pills" className="d-flex flex-column ">
                            {listItems.map((item, index) => (
                                <Nav.Item key={index}>
                                    <Nav.Link eventKey={index}>{item.name}</Nav.Link>
                                </Nav.Item>
                            ))}
                        </Nav>)
                    )}
                </Col>
                <Col className='position-relative'>
                    {loading2 && (
                        <div className="text-center py-5">
                            <div className='w-10 faq-loader d-flex justify-content-center align-items-center'>
                                <span className="loader"></span>
                            </div>
                        </div>
                    )}

                    {error2 && (
                        <div className="alert alert-danger text-center fs-3">
                            {error2}
                        </div>
                    )}

                    {listItems && faqData && (
                        <Tab.Content>
                            {listItems.map((cat, index) => (
                                <Tab.Pane key={`tab-pane-${cat.id}`} eventKey={index}>
                                    <Accordion defaultActiveKey={3} className='d-flex flex-column gap-5'>
                                        {faqData.map((item, index) => (
                                            item.category_id === cat.id &&(
                                                <Accordion.Item  key={`accordion-${cat.id}-${item.title}`} eventKey={index}>
                                                    <Accordion.Header>{item.title}</Accordion.Header>
                                                    <Accordion.Body className='d-flex flex-column gap-4'>
                                                        {/* <div>{item.content1}</div> */}
                                                        <div className='content-2' dangerouslySetInnerHTML={{ __html: item.body }} />
                                                        {/* <div className='content-3' dangerouslySetInnerHTML={{ __html: item.content3 }} /> */}
                                                        {/* <div>{item.category}</div> */}
                                                    </Accordion.Body>
                                                </Accordion.Item> )
                                        ))}
                                    </Accordion>
                                </Tab.Pane>
                            ))}
                        </Tab.Content>
                    )}
                </Col>
            </div>
        </Tab.Container>
    )
}

export default Menu
