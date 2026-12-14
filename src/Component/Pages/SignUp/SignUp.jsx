/* eslint-disable no-unused-vars */
import React, { useRef, useState, useEffect } from 'react'
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { ImFacebook } from "react-icons/im";
import { FaApple } from "react-icons/fa";
import { IoEyeOutline } from "react-icons/io5";


import Layout from '../../Layout/Layout'
import Home from '../Home/Home'
import { MainBtn } from '../../Components/Button/MainBtn'

import './SignUp.css'
import { Link, NavLink } from 'react-router';
function SignUp() {
    const [formData, setFormData] = useState(
        {
            "name": "",
            "mail": "",
            "field_mobile": "",
            "field_name": "",
            "field_surname": "",
            "field_gender": "",
            "pass": "",
            "confirmPass": "",
            "user_picture": null,
            "termsAccepted": false
        }
    )
    const [errors, setErrors] = useState({
        passwordMatch: false,
        termsAccepted: false,
        apiError: null
    });
    const [message, setMessage] = useState()
    const [loading, setLoading] = useState(false)
    const [imageSrc, setImageSrc] = useState("No File Chosen");
    const [isInitiliaze, setIsInitiliaze] = useState(true)
    const [isAuthorized, setIsAuthorized] = useState(false)
    const [userInfo, setUserInfo] = useState({})

    const passwordRef = useRef();
    const confirmPasswordRef = useRef();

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
    const handleConfirmPassword = () => {
        if (confirmPasswordRef.current.value) {
            if (confirmPasswordRef.current.type === "password") {
                confirmPasswordRef.current.type = "text"
            }
            else {
                confirmPasswordRef.current.type = "password"
            }
        }
    }
    const handleSignUp = (e) => {
        e.preventDefault()
        setErrors({
            passwordMatch: false,
            termsAccepted: false,
            apiError: null
        })
        setMessage(null)

        if (formData.pass !== formData.confirmPass) {
            setErrors({
                ...errors,
                passwordMatch: true
            })
            return
        }

        if (!formData.termsAccepted) {
            setErrors({
                ...errors,
                termsAccepted: true
            })
            return
        }
        setLoading(true)
        const requestBody = {
            name: {
                value: formData.name
            },
            mail: {
                value: formData.mail
            },
            field_mobile: {
                value: formData.field_mobile
            },
            field_name: {
                value: formData.field_name
            },
            field_surname: {
                value: formData.field_surname
            },
            field_gender: {
                target_id: formData.field_gender
            },
            pass: {
                value: formData.pass
            },
        };

        if (formData.user_picture) {
            requestBody.user_picture = {
                value: formData.user_picture
            };
        }
        fetch(`https://tamkeen-dev.com/api/user/registerpass?_format=json`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(requestBody)


        })
            .then(response => {
                if (!response.ok) {
                    // throw new Error("something went wrong")
                    return response.json().then(serverError => {
                        throw new Error(serverError.message || "Resgitration Failed")
                    })
                }
                return response.json()
            })
            .then(data => {
                console.log(data)
                setMessage('Your account have been created successfully,check your email to activate it')
                setFormData({
                    "name": "",
                    "mail": "",
                    "field_mobile": "",
                    "field_name": "",
                    "field_surname": "",
                    "field_gender": "",
                    "pass": "",
                    "confirmPass": "",
                    "user_picture": null,
                    "termsAccepted": false
                })
            })
            .catch(err => {
                setErrors({ ...errors, apiError: err.message })
                console.log(err)
            })
            .finally(() => {
                console.log('fetch completed')
                setTimeout(() => {
                    setLoading(false)
                }, 2000)
            })
    }
    
    useEffect(() => {
        const localSUsernamne = localStorage.getItem('username')
        const localSUserID = localStorage.getItem('userID')
        const localSLogout_token = localStorage.getItem('logout_token')

        if (localSUsernamne && localSUserID && localSLogout_token) {
            setIsAuthorized(true)

            // setUserInfo(
            //     {
            //         username: localSUsernamne,
            //         userID: localSUserID
            //     }
            // )
        }

        setIsInitiliaze(false)

    }, [])

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    })
    // if (loading) return (
    //     <div className='w-10 login-loader d-flex justify-content-center align-items-center'>
    //         <span className="loader"></span>
    //     </div>
    // )

    if (isInitiliaze) return (
        <div></div>
    )

    if (isAuthorized) return (
        // <div>Hello {userInfo.username}</div>
        <Home />
    )
    return (
        <div>
            <Layout title="Sign In" path="/login" para="Already have an account?" leftclass="justify-content-center" rightclass="justify-content-center" />
            <div className="login signup d-flex">
                <Col md={5} className='left'>
                </Col>
                <Col md={7} className='right'>
                    <div className='d-flex flex-column gap-5'>
                        {message ? <div className="alert alert-success text-center fs-3">
                            {message}
                        </div> : ''}
                        <div>
                            {errors.apiError ? <div className="alert alert-danger text-center fs-3">
                                {errors.apiError}
                            </div> : ''}

                            {errors.passwordMatch ? <div className="alert alert-danger text-center fs-3">
                                you have password mismatch problem.
                            </div> : ''}
                        </div>
                        <h2>Create your account</h2>
                        <Form onSubmit={handleSignUp} className='d-flex'>
                            <Row>
                                <div className=' form-grid align-items-end'>
                                    <Form.Group className="mb-4" controlId="formBasicFname">
                                        <Form.Label>Full Name</Form.Label>
                                        <Form.Control type="text" value={formData.field_name} placeholder='First name'
                                            onInput={(e) => {
                                                setFormData({ ...formData, 'field_name': e.target.value })
                                            }} required />
                                        <Form.Text className="text-muted">
                                        </Form.Text>
                                    </Form.Group>
                                    <Form.Group className="mb-4" controlId="formBasicLname">
                                        <Form.Label> </Form.Label>

                                        <Form.Control type="text" value={formData.field_surname} placeholder='Last name'
                                            onInput={(e) => {
                                                setFormData({ ...formData, 'field_surname': e.target.value })
                                            }} required />
                                        <Form.Text className="text-muted">
                                        </Form.Text>
                                    </Form.Group>
                                </div>
                                <Form.Group className="mb-4" controlId="formBasicMobile">
                                    <Form.Label>Mobile</Form.Label>
                                    <Form.Control type="text" value={formData.field_mobile} placeholder='ex: 963 000 0000'
                                        onInput={(e) => {
                                            setFormData({ ...formData, 'field_mobile': e.target.value })
                                        }} required />
                                    <Form.Text className="text-muted">
                                    </Form.Text>
                                </Form.Group>
                                <Form.Group className="mb-4" controlId="formBasicUsername">
                                    <Form.Label>Username</Form.Label>
                                    <Form.Control type="text" value={formData.name} placeholder='Username'
                                        onInput={(e) => {
                                            setFormData({ ...formData, 'name': e.target.value })
                                        }} required />
                                    <Form.Text className="text-muted">
                                    </Form.Text>
                                </Form.Group>
                                <Form.Group className="mb-4" controlId="formBasicEmail">
                                    <Form.Label>Email</Form.Label>
                                    <Form.Control type="text" value={formData.mail} placeholder=' Email address'
                                        onInput={(e) => {
                                            setFormData({ ...formData, 'mail': e.target.value })
                                        }} required />
                                    <Form.Text className="text-muted">
                                    </Form.Text>
                                </Form.Group>
                                <Form.Group className="mb-4 d-flex flex-column" controlId="formBasicGender">
                                    <Form.Label>Gender</Form.Label>
                                    <div className="d-flex gap-5">
                                        <Form.Check
                                            inline
                                            label="Male"
                                            name="group1"
                                            type="radio"
                                            id={`inline-radio-1`}
                                            value="9"
                                            checked={formData.field_gender === "9"}
                                            onChange={(e) =>
                                                setFormData({ ...formData, field_gender: e.target.value })
                                            }
                                        />
                                        <Form.Check
                                            inline
                                            label="Female"
                                            name="group1"
                                            type="radio"
                                            id={`inline-radio-2`}
                                            value="10"
                                            checked={formData.field_gender === "10"}
                                            onChange={(e) =>
                                                setFormData({ ...formData, field_gender: e.target.value })
                                            }
                                        />
                                    </div>
                                    <Form.Text className="text-muted">
                                    </Form.Text>
                                </Form.Group>
                                {/* <Form.Group className="mb-4" controlId="formBasicPhoto">
                                    <div className=' file-container '>
                                        <div className='image-holder d-flex align-items-center justify-content-center'>
                                            {formData.user_picture ? (
                                                <img src={URL.createObjectURL(formData.user_picture)} alt="/Articula/images/image.png" style={{ maxWidth: '100%', height: '100%' }} />
                                            ) : (
                                                <img className='altimage' src='/Articula/images/image.png' />
                                            )
                                            }
                                        </div>
                                        <div className='d-flex flex-column'>
                                            <Form.Label className='mb-3'>Please upload square image, size less than 800 kb</Form.Label>
                                            <div className='file-div'>
                                                <Form.Label className='file-label'>
                                                    Choose File
                                                </Form.Label>
                                                <span>{imageSrc}</span>
                                            </div>
                                            <Form.Control className='d-none' type="file" accept="image/*"
                                                onChange={handleImageUpload} />
                                        </div>
                                    </div>
                                    <Form.Text className="text-muted">
                                    </Form.Text>
                                </Form.Group> */}
                                <div className=' form-grid'>
                                    <Form.Group className="mb-5 position-relative" controlId="formBasicPassword">
                                        <Form.Label>Password</Form.Label>
                                        <Form.Control ref={passwordRef} type="password" value={formData.pass} placeholder="Create password"
                                            onInput={(e) => {
                                                setFormData({ ...formData, 'pass': e.target.value })
                                            }} required />
                                        <IoEyeOutline className='eye' onClick={handlePass} />
                                    </Form.Group>
                                    <Form.Group className="mb-5  position-relative" controlId="formBasicConfirmPassword">
                                        <Form.Label>Confirm Password</Form.Label>
                                        <Form.Control ref={confirmPasswordRef} type="password" value={formData.confirmPass} placeholder="Confirm password"
                                            onInput={(e) => {
                                                setFormData({ ...formData, 'confirmPass': e.target.value });
                                                setErrors({
                                                    ...errors,
                                                    passwordMatch: e.target.value !== formData.pass
                                                });
                                            }} required />
                                        <IoEyeOutline className='eye' onClick={handleConfirmPassword} />
                                        {/* {errors.passwordMatch && (
                                            <Form.Text className="text-danger">
                                                Passwords do not match
                                            </Form.Text>
                                        )} */}
                                    </Form.Group>
                                </div>
                                <div className='mb-4 d-flex flex-wrap row-gap-3 justify-content-between align-items-center'>
                                    <Form.Group className="checkbox-input d-flex align-items-center" controlId="formBasicCheckbox">

                                        <Form.Check type="checkbox"
                                            checked={formData.termsAccepted}
                                            onChange={(e) => {
                                                setFormData({ ...formData, termsAccepted: e.target.checked });
                                                setErrors({
                                                    ...errors,
                                                    termsAccepted: !e.target.checked
                                                });
                                            }}
                                            required />
                                        <Form.Label className='mb-0'>I Agree with all of your <NavLink to="/terms&conditions" > Terms & Conditions</NavLink></Form.Label>
                                        {errors.termsAccepted && (
                                            <Form.Text className="text-danger">
                                                You must accept the terms and conditions
                                            </Form.Text>
                                        )}
                                    </Form.Group>

                                    <MainBtn image="/Articula/images/ArrowRight.png" styleCus={{ padding: '1rem 2.2rem' }} classname="main-btn-2" title={(loading) ? 'Creating Account...' : 'Create Account'} disabled={loading || formData.name.length < 5 || formData.pass.length < 6} />
                                </div>
                                {/* {(errors.apiError) ? <div style={{ color: '#c90000' }}>{errors.apiError}</div> : ''} */}
                            </Row>
                        </Form>
                        <div className='sign-in-with'>
                            <div className='position-relative mb-5'>
                                <img src="/Articula/images/Devider.png" alt="" />
                                <span>Sign Up with</span>
                            </div>
                            <div className='sign-in-links '>
                                <a href='' className='d-flex align-items-center google'>
                                    <img src="/Articula/images/google.png" alt="" />
                                    <div>Google</div>
                                </a>
                                <a href='' className='d-flex align-items-center facebook'>
                                    <ImFacebook style={{ color: "#4267B2" }} />
                                    <div>Facebook</div>
                                </a>
                                <a href='' className='d-flex align-items-center apple'>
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

export default SignUp
