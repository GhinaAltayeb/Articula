/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import { Link, NavLink, useNavigate } from 'react-router';
import './Layout.css'
import { MainLink } from '../Components/Button/MainBtn';

import Col from 'react-bootstrap/Col';
import { useContext, useEffect, useState } from 'react';
import Dropdown from 'react-bootstrap/Dropdown';
import { useUser } from '../../UseConext/UserContext';

function Layout(props) {
    const { user, fetchCSRFToken, setUser } = useUser() || {};
    const navigate = useNavigate()
    let {
        loggedIn = false,
        name = '',
        logout_token = '',
        token = '',
        id = '',
        userImage = '',
        rememberMe
    } = user || {};

    loggedIn = user?.loggedIn || false
    // logout_token = user?.logout_token || ''
    const [error, setError] = useState(null)

    // const fetchUserData = async () => {
    //     const csrf_token = await fetchCSRFToken()
    //     setError(null)
    //     console.log("re render")
    //     fetch(`https://tamkeen-dev.com/api/user/${id}?_format=json`, {
    //         method: 'GET',
    //         headers: {
    //             'Content-Type': 'application/json',
    //             'Authorization': `Basic ${token}`,
    //             'X-CSRF-Token': csrf_token,
    //         },
    //     })
    //         .then(response => {
    //             if (!response.ok) throw new Error('Failed to fetch user data')
    //             return response.json()
    //         })
    //         .then(data => {
    //             console.log(data)
    //             setUserImage(data.user_picture?.[0]?.url || null)
    //         })
    //         .catch(err => setError(err.message))
    //         .finally(() => {
    //             console.log("fetch ended")
    //         })
    // }

    // useEffect(() => {
    //     loggedIn? fetchUserData() : ''
    // }, [])

    const logOut = async (e) => {
        if (rememberMe) {
            localStorage.removeItem('username')
            localStorage.removeItem('userID')
            localStorage.removeItem('logout_token')
            localStorage.removeItem('user')
        }
        else {
            sessionStorage.removeItem('username')
            sessionStorage.removeItem('userID')
            sessionStorage.removeItem('logout_token')
            sessionStorage.removeItem('user')
        }
        setUser(null)
        navigate('/login', { replace: true })
        // e.preventDefault()
        // const csrf_token = await fetchCSRFToken();

        // console.log(csrf_token);
        // console.log(typeof (logout_token));

        // fetch(`https://tamkeen-dev.com/api/user/logout?_format=json`, {
        //     method: 'POST',
        //     // credentials: 'include',
        //     headers: {
        //         // Authorization: `Basic ${token}`,
        //         'Content-Type': 'application/json',
        //         // 'X-CSRF-Token': csrf_token
        //     },
        //     body: JSON.stringify({
        //         token: "9mJFJBxeY46KLVoPXOmCqqhXpz91bPVyBP1lc3RGzz0"
        //     })
        // })
        //     .then(response => {
        //         if (!response.ok) {
        //             return response.json().then(serverError => {
        //                 throw new Error(serverError.message)
        //             })
        //         }
        //         return response.json()
        //     })
        //     .then(data => {
        //         console.log(data)
        //         sessionStorage.removeItem('username')
        //         sessionStorage.removeItem('userID')
        //         sessionStorage.removeItem('logout_token')
        //         sessionStorage.removeItem('user')
        //     })
        //     .catch(err => {
        //         setError(err.message)
        //         console.log(err.message)
        //     })
        //     .finally(() => {
        //         // setLoading(false);
        //         console.log("fetch ended")
        //     })
    }
    return (
        <>
            <div className='layout d-flex justify-content-between flex-row pt-4 pb-4'>
                <Col md={5} className={`d-flex ${props.leftclass}`}>
                    <NavLink to="/" className="logo d-flex align-items-center justify-content-center gap-2" >
                        <img src="/Articula/images/GraduationCap.png" alt="" /> Articula
                    </NavLink>
                </Col>
                {loggedIn ?
                    <Col md={7} className={`d-flex align-items-center gap-4 ${props.rightclass}`} >
                        <Dropdown className=''>
                            <Dropdown.Toggle className='d-flex align-items-center gap-3' variant="" id="dropdown-basic">
                                <span>{name}</span>
                                <div className='image' style={{ backgroundImage: `url(${userImage ? userImage : '/Articula/images/profile.png'})` }}>
                                </div>
                            </Dropdown.Toggle>
                            <Dropdown.Menu>
                                <Dropdown.Item as={Link} to="/my-account"> My Account</Dropdown.Item>
                                <Dropdown.Item as={Link} to="/my-articles">My Articles</Dropdown.Item>
                                <Dropdown.Item onClick={logOut} > Logout</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>

                    </Col>
                    :
                    <Col md={7} className={`d-flex align-items-center gap-4 ${props.rightclass}`} >
                        {props.children ? "" : <p>{props.para}</p>}
                        <MainLink path={props.path} classname="main-btn-1" title={props.title} />
                        {props.children}
                    </Col>
                }
            </div>
        </>
    )
}

export default Layout
