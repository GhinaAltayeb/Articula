import Breadcrumb from 'react-bootstrap/Breadcrumb';
import Container from 'react-bootstrap/Container';
import { Link, NavLink } from 'react-router';
function BreadCrumb({details}) {
    const {current , prev , currentPath , prevPath }=details
    return (
        <Breadcrumb>
            <Container className='bread-crumb-container align-items-center row-gap-2 d-flex flex-column'>
                <h5>{current}</h5>
                <div className='d-flex'>
                    <Breadcrumb.Item linkAs={Link} linkProps={{ to: prevPath }} >
                        {prev}
                    </Breadcrumb.Item>
                    <Breadcrumb.Item className='active' linkAs={Link} linkProps={{to: currentPath}}>
                        {current}
                    </Breadcrumb.Item>
                </div>
            </Container>
        </Breadcrumb>
    )
}

export default BreadCrumb
