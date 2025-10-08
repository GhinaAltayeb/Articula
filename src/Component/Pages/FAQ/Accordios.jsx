import React from 'react'
import Accordion from 'react-bootstrap/Accordion';
import Col from 'react-bootstrap/Col';

function Accordios() {
    const faqData = [
        {
            title: 'Fusce placerat interdum magna, ut ultrices odio pharetra pulvinar.',
            content: 'Lorem ipsum dolor sit amet consectetur adipisicing elit...',
        },
        {
            title: 'Proin lacinia lobortis metus, ut faucibus eros ullamcorper et.',
            content: 'Lorem ipsum dolor sit amet consectetur adipisicing elit...',
        },
        {
            title: 'Etiam a nisl dui. Integer sed eros sed leo blandit interdum eget nec',
            content: 'Lorem ipsum dolor sit amet consectetur adipisicing elit...',
        },
        {
            title: 'Nulla id ligula ligula.',
            content1:"Aliquam semper tellus vel lacus rutrum mollis. Nunc vitae iaculis lacus, id fringilla leo. Nulla dictum, enim nec bibendum auctor, lorem mi rutrum urna, sed luctus urna nibh sit amet velit. Sed varius sem semper leo ultricies tincidunt. Etiam id ligula ut augue auctor molestie ut quis felis.",
            content2:`  1. Sed lorem elit, aliquam vel neque condimentum.
                        2. Cras ullamcorper posuere felis.
                        3. Donec dignissim metus felis.`,
            content3:`Sed interdum dignissim odio, vitae mollis nisi congue nec. Ut tellus metus, posuere vel odio ut, ullamcorper rutrum ex. Curabitur porttitor sem nec felis mollis, nec laoreet leo iaculis.
                        Donec ut massa
                        ac magna iaculis imperdiet ut viverra arcu.`,
            content4:"Proin quis elementum velit, eget efficitur nulla. Donec tellus massa, faucibus id nulla sit amet, feugiat viverra justo. Curabitur auctor nibh ut ante lacinia, ac finibus sem pulvinar. Suspendisse vestibulum in dolor eget sodales. Curabitur justo risus, vehicula ac mollis sit amet, gravida sed erat."
            
        },
        {
            title: 'Etiam non tellus non dolor suscipit vehicula. ',
            content: 'Lorem ipsum dolor sit amet consectetur adipisicing elit...',
        },
        {
            title: 'Vestibulum pellentesque ex magna.',
            content: 'Lorem ipsum dolor sit amet consectetur adipisicing elit...',
        },
        {
            title: 'Ut ullamcorper est sit amet quam aliquet mattis.',
            content: 'Lorem ipsum dolor sit amet consectetur adipisicing elit...',
        },
    ];
    return (
        <Col className=' d-flex flex-column gap-5'>
            {faqData.map((item, index) => (
                <Accordion key={index} defaultActiveKey="0" flush>
                    <Accordion.Item eventKey={index}>
                        <Accordion.Header>{item.title}</Accordion.Header>
                        <Accordion.Body className='d-flex flex-column gap-4'>
                            <div>{item.content1}</div>
                            <div>{item.content2}</div>
                            <div>{item.content3}</div>
                            <div>{item.content4}</div>
                        </Accordion.Body>
                    </Accordion.Item>
                </Accordion>
            ))}
        </Col>
    )
}

export default Accordios
