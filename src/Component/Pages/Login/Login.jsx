/* eslint-disable no-unused-vars */
import React, { useContext, useRef } from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import Layout from '../../Layout/Layout'
import Home from '../Home/Home'
import './login.css'

import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { MainBtn } from '../../Components/Button/MainBtn'
import { ImFacebook } from "react-icons/im";
import { FaApple } from "react-icons/fa";
import { IoEyeOutline } from "react-icons/io5";
import { useUser } from '../../../UseConext/UserContext'
import { useNavigate } from 'react-router'

const Login = () => {
    const navigate = useNavigate()
    const [formData, setFormData] = useState(
        {
            'id': '',
            'name': '',
            'pass': '',
            'loggedIn': false,
            'csrf_token': '',
            'logout_token': '',
            'rememberMe': false
        }
    )
    const { login } = useUser();
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(false)

    const [isAuthorized, setIsAuthorized] = useState(false)
    const [userInfo, setUserInfo] = useState({})

    const [isInitiliaze, setIsInitiliaze] = useState(true)

    ////handle toggle password
    const passwordRef = useRef()
    const handlePass = () => {
        if (passwordRef.current.value) {
            if (passwordRef.current.type === "password") {
                passwordRef.current.type = "text"
            }
            else {
                passwordRef.current.type = "password"
            }
        }
    }

    const handLoginForm = (event) => {
        event.preventDefault()

        setError(null)

        setLoading(true)

        fetch(`https://tamkeen-dev.com/api/user/login?_format=json`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(
                {
                    "name": formData.name,
                    "pass": formData.pass,
                }
            )
        })
            .then(response => {
                if (!response.ok) {
                    // throw new Error("something went wrong")
                    return response.json().then(serverError => {
                        throw new Error(serverError.message || "something went wrong")
                    })
                }
                return response.json()
            })
            .then(data => {
                console.log(data)
                const userData = {
                    id: data.current_user.uid,
                    name: data.current_user.name,
                    csrf_token: data.csrf_token,
                    logout_token: data.logout_token,
                    loggedIn: true,
                    token: btoa(`${data.current_user.name}:${formData.pass}`),
                    rememberMe: formData.rememberMe
                };

                login(userData);

                if (formData.rememberMe) {
                    localStorage.setItem('username', data.current_user.name)
                    localStorage.setItem('userID', data.current_user.uid)
                    localStorage.setItem('logout_token', data.logout_token)
                }
                else {
                    sessionStorage.setItem('username', data.current_user.name)
                    sessionStorage.setItem('userID', data.current_user.uid)
                    sessionStorage.setItem('logout_token', data.logout_token)
                }

                setIsAuthorized(true)
            })
            .catch(err => {

                setError(err.message)

            })
            .finally(() => {
                console.log('fetch completed')
                setTimeout(() => {
                    setLoading(false)
                }, 2000)
            })
    }

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    })

    useEffect(() => {
        const localSUsernamne = sessionStorage.getItem('username')
        const localSUserID = sessionStorage.getItem('userID')
        const localSLogout_token = sessionStorage.getItem('logout_token')

        console.log(userInfo)

        if (localSUsernamne && localSUserID && localSLogout_token) {
            setIsAuthorized(true)

            setUserInfo(
                {
                    username: localSUsernamne,
                    userID: localSUserID
                }
            )
        }

        setIsInitiliaze(false)

    }, [])

    if (loading) return (
        <div className='w-10 login-loader d-flex justify-content-center align-items-center'>
            <span className="loader"></span>
        </div>
    )

    if (isInitiliaze) return (
        <div></div>
    )

    if (isAuthorized) return (
        navigate('/')
    )

    return (
        <div className='login'>
            <Layout title="Create account" para="Don’t have account?" path="/signup" leftclass="justify-content-center" rightclass="justify-content-center" />
            <div className=" d-flex">
                <Col md={5} className='left'>
                    {/* <img src="/Articula/images/login.png" alt="" /> */}
                </Col>
                <Col md={7} className='right'>
                    <div className='d-flex flex-column gap-5'>

                        {error ? <div className="alert alert-danger text-center fs-3">
                            {error}
                        </div> : ''}

                        <h2>Sign in to your account</h2>

                        <Form onSubmit={handLoginForm}>
                            <Form.Group className="mb-4" controlId="formBasicEmail">
                                <Form.Label>Email</Form.Label>
                                <Form.Control type="text" value={formData.name} placeholder='Username or email address...'
                                    onInput={(e) => {
                                        setFormData({ ...formData, 'name': e.target.value })
                                    }} required />
                                <Form.Text className="text-muted">
                                </Form.Text>
                            </Form.Group>
                            <Form.Group className="mb-5 position-relative" controlId="formBasicPassword">
                                <Form.Label>Password</Form.Label>
                                <Form.Control ref={passwordRef} type="password" value={formData.pass} placeholder="Password"
                                    onInput={(e) => {
                                        setFormData({ ...formData, 'pass': e.target.value })
                                    }} required />
                                <IoEyeOutline className='eye' onClick={handlePass} />
                            </Form.Group>
                            <div className='mb-4 d-flex justify-content-between align-items-center'>
                                <Form.Group className="checkbox-input" controlId="formBasicCheckbox">
                                    <Form.Check className='d-flex align-items-center' type="checkbox" label="Remember me"
                                        onChange={(e) => {
                                            setFormData({ ...formData, 'rememberMe': !formData.rememberMe })
                                        }} />
                                </Form.Group>

                                <MainBtn type='submit' image="/Articula/images/ArrowRight.png" styleCus={{ padding: '1rem 5.6rem' }} classname="main-btn-2" title={(loading) ? 'Signing in ...' : 'Sign In'} disabled={loading} />
                                {/* || formData.name.length < 6 || formData.pass.length < 6 */}
                            </div>
                            {/* {(error) ? <div style={{ color: '#c90000' }}>{error}</div> : ''} */}

                        </Form>
                        <div className='sign-in-with'>
                            <div className='position-relative mb-5'>
                                <img src="/Articula/images/Devider.png" alt="" />
                                <span>Sign In with</span>
                            </div>
                            <div className='sign-in-links '>
                                <a href='' className='google d-flex align-items-center'>
                                    <img src="/Articula/images/google.png" alt="" />
                                    <div>Google</div>
                                </a>
                                <a href='' className='facebook d-flex align-items-center'>
                                    <ImFacebook style={{ color: "#4267B2" }} />
                                    <div>Facebook</div>
                                </a>
                                <a href='' className='apple d-flex align-items-center'>
                                    <FaApple style={{ color: "black" }} />
                                    <div>Apple</div>
                                </a>
                            </div>
                        </div>
                    </div>
                </Col>
            </div>
        </div>
    )
}

export default Login