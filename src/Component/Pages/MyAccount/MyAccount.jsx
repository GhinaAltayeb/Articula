/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import React, { useEffect, useRef, useState } from 'react'
import NavbarComp from '../../Navbar/NavbarComp'
import Footer2 from '../../Layout/Footer/Footer2'
import SignUp from '../SignUp/SignUp'
import Home from '../Home/Home'

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import { IoEyeOutline } from "react-icons/io5";
import './MyAccount.css'
import '../Login/login.css'
import '../SignUp/SignUp.css'
import { useUser } from '../../../UseConext/UserContext';
import { FaUserEdit } from "react-icons/fa";

function MyAccount() {
    const { user, fetchCSRFToken, setUser, updateImage } = useUser() || {};
    const { id, token = '', rememberMe } = user || {};
    const profileForm = useRef();
    const formActions = useRef();
    const passwordRef = useRef();
    const confirmPasswordRef = useRef();
    const currentPasswordRef = useRef();
    const [showPass, setShowPass] = useState(false)
    const [deleted, setDeleted] = useState(false)
    const [edited, setEdited] = useState(false)
    const [originalData, setOriginalData] = useState(null);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        mobile: '',
        username: '',
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
        image: null,
        // imagePreview: ''
    });
    const [changes, setChanges] = useState({})
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(false)
    const [actionLoading, setActionLoading] = useState(false)
    const [initialLoadComplete, setInitialLoadComplete] = useState(false)

    const [imageSrc, setImageSrc] = useState("No File Chosen")
    const [imagePreview, setImagePreview] = useState(null)

    const handlePass = () => {
        if (passwordRef.current) {
            passwordRef.current.type = passwordRef.current.type === "password" ? "text" : "password"
        }
    }

    const handleConfirmPassword = () => {
        if (confirmPasswordRef.current) {
            confirmPasswordRef.current.type = confirmPasswordRef.current.type === "password" ? "text" : "password"
        }
    }

    const handleCurrentPassword = () => {
        if (currentPasswordRef.current) {
            currentPasswordRef.current.type = currentPasswordRef.current.type === "password" ? "text" : "password"
        }
    }

    const handleImageUpload = (event) => {
        const file = event.target.files[0]
        if (!file) return

        if (!file.type.match('image.*')) {
            setError('Please upload an image file (JPEG, PNG, etc.)')
            return
        }
        if (file.size > 800 * 1024) {
            setError('Image must be smaller than 800KB');
            return
        }

        const imgUrl = URL.createObjectURL(file)
        setImagePreview(imgUrl)
        setImageSrc(file.name);

        setFormData(prev => ({
            ...prev,
            image: file,
            // imagePreview: imgUrl
        }));


        if (originalData && originalData["image"] !== file) {
            setChanges(prev => ({ ...prev, ["image"]: file }));
        } else {
            setChanges(prev => {
                const newChanges = { ...prev };
                delete newChanges["image"];
                // delete newChanges["imagePreview"];
                return newChanges;
            });
        }

    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))

        if (name === 'email') {
            currentPasswordRef.current.setAttribute('required', '')
        }
        else {
            currentPasswordRef.current.removeAttribute('required')
        }

        if (name === 'newPassword') {
            currentPasswordRef.current.setAttribute('required', '')
        }

        if (originalData && originalData[name] !== value) {
            setChanges(prev => ({ ...prev, [name]: value }))
        } else {
            setChanges(prev => {
                const newChanges = { ...prev }
                delete newChanges[name]
                return newChanges
            })
        }
    }

    const uploadMainImage = async () => {
        if (!formData.image) return null

        const csrf_token = await fetchCSRFToken()

        try {
            const response = await fetch('https://tamkeen-dev.com/api/file/upload/user/user/user_picture?_format=json', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/octet-stream',
                    'Content-Disposition': `file; filename="${imageSrc}"`,
                    'X-CSRF-Token': csrf_token,
                    'Authorization': `Basic ${token}`
                },
                body: formData.image
            });

            if (!response.ok) {
                let serverError
                await response.json().then(error => serverError = error.message)
                throw new Error(serverError)
            }

            return (await response.json()).fid[0].value
        } catch (err) {
            setError(err.message)
            console.error("Main image upload error:", err)
            return null
        }
    }

    const handleEditForm = async (e) => {
        e.preventDefault()
        setActionLoading(true)
        setError(null)

        const csrf_token = await fetchCSRFToken()

        if (changes.newPassword && changes.newPassword !== changes.confirmPassword) {
            setError("Passwords don't match")
            return
        }

        let newImageId = null
        if (changes.image) {
            newImageId = await uploadMainImage()
        }

        const payload = {}
        // console.log("changes")
        // console.log(changes)
        if (changes.firstName) payload.field_name = [{ value: changes.firstName }]
        if (changes.lastName) payload.field_surname = [{ value: changes.lastName }]
        if (changes.email) {
            payload.mail = [{ value: changes.email }]
            if (!changes.currentPassword) {
                setError("You should put your current password")
                return
            }
        }
        if (changes.mobile) payload.field_mobile = [{ value: changes.mobile }]
        if (changes.username) payload.name = [{ value: changes.username }]

        if (changes.newPassword) payload.pass = [{ existing: changes.currentPassword, value: changes.newPassword }]
        else if (changes.currentPassword) payload.pass = [{ existing: changes.currentPassword }]

        if (newImageId) {
            payload.user_picture = [{ target_id: newImageId }]
        }

        // console.log(payload)
        fetch(`https://tamkeen-dev.com/api/user/${id}?_format=json`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Basic ${token}`,
                'X-CSRF-Token': csrf_token,
            },
            body: JSON.stringify(payload)
        })
            .then(response => {
                if (!response.ok) {
                    return response.json().then(serverError => {
                        throw new Error(serverError.message)
                    })
                }
                return response.json()
            })

            .then((data) => {
                // console.log(data)
                changes.newPassword ? setUser({ ...user, 'token': btoa(`${user.name}:${changes.newPassword}`) }) : ''
                if (newImageId) {
                    setUser({ ...user, userImage: data.user_picture[0].url })
                    // let userData = localStorage.getItem('user');
                    // userData = JSON.parse(userData);
                    // userData.userImage = data.user_picture[0].url || null;
                    rememberMe ? localStorage.setItem('user', JSON.stringify(user)) : sessionStorage.setItem('user', JSON.stringify(user));
                }
                setOriginalData(prev => ({ ...prev, ...changes }))
                setChanges({})
                cancelEdit()
                setEdited(prev => !prev)
            })
            .catch(err => {
                setError(err.message)
            })
            .finally(() => {
                setActionLoading(false);
                console.log("fetch ended")
            })
    }

    const fetchUserData = async () => {
        const csrf_token = await fetchCSRFToken()
        setError(null)
        setLoading(true)
        fetch(`https://tamkeen-dev.com/api/user/${id}?_format=json`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Basic ${token}`,
                'X-CSRF-Token': csrf_token,
            },
        })
            .then(response => {
                if (!response.ok) throw new Error('Failed to fetch user data')
                return response.json()
            })
            .then(data => {
                // console.log(data)
                const userData = {
                    firstName: data.field_name?.[0]?.value || '',
                    lastName: data.field_surname?.[0]?.value || '',
                    email: data.mail?.[0]?.value || '',
                    mobile: data.field_mobile?.[0]?.value || '',
                    username: data.name?.[0]?.value || '',
                    currentPassword: '',
                    newPassword: '',
                    confirmPassword: '',
                    image: data.user_picture?.[0]?.url || null,
                    // imagePreview: data.user_picture ? URL.createObjectURL(data.user_picture[0].value) : '',
                }
                setFormData(userData)
                setOriginalData(userData)
            })
            .catch(err => setError(err.message))
            .finally(() => {
                setLoading(false)
                setInitialLoadComplete(true)
                console.log("fetch ended")
            })
    }

    useEffect(() => {
        fetchUserData()
    }, [edited])

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    })

    // Toggle edit mode
    const editProfile = () => {
        const isEditing = formActions.current.style.display === 'block';
        if (!isEditing) {
            formActions.current.style.display = 'block';
            profileForm.current.querySelectorAll('input').forEach(input => {
                input.disabled = false;
            });
            document.getElementById("editToggleBtn").innerHTML = "Cancel edit";
        } else {
            cancelEdit();
        }
    };

    // Cancel edit mode 
    const cancelEdit = () => {
        setFormData({ ...originalData })
        setChanges({})
        profileForm.current.querySelectorAll('input').forEach(input => {
            input.disabled = true
        });
        formActions.current.style.display = 'none'
        document.getElementById("editToggleBtn").innerHTML = "Edit"
    };

    const deleteProfile = async () => {
        if (window.confirm("Are you sure you want to delete your account? This action cannot be undone.")) {
            const csrf_token = await fetchCSRFToken()

            fetch(`https://tamkeen-dev.com/api/user/${id}?_format=json`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-Token': csrf_token,
                    'Authorization': `Basic ${token}`
                },
            })
                .then(response => {
                    if (response.status === 204) {
                        return null;
                    }
                    if (!response.ok) {
                        return response.json().then(serverError => {
                            throw new Error(serverError.message)
                        })
                    }
                    return response.json();
                })
                .then(data => {
                    setDeleted(true)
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
                })
                .catch(err => setError(err.message))
                .finally(() => {
                    setLoading(false)
                    console.log("fetch ended")
                });
        }
        else {
            return
        }
    }

    return (
        <>
            {(!initialLoadComplete || loading) ? (
                <div className="w-10 faq-loader d-flex justify-content-center align-items-center">
                    <span className="loader"></span>
                </div>
            )
                : deleted ? <Home /> :
                    (<div className='my-account d-flex flex-column h-100vh'>
                        <NavbarComp />
                        <div className='profile login signup mb-auto'>
                            <Container>
                                <Row className=''>
                                    {(loading || actionLoading) && (
                                        <div className="w-10 faq-loader d-flex justify-content-center align-items-center">
                                            <span className="loader"></span>
                                        </div>
                                    )}
                                    <Col className="profile-card p-0 bg-white" lg={12}>
                                        <div className="profile-header position-relative">
                                            <button onClick={editProfile} id="editToggleBtn" className="btn btn-light profile-edit-btn">
                                                Edit 
                                                {/* <FaUserEdit /> */}
                                            </button>
                                            {formData.image ?

                                                <div className="profile-avatar" style={{ backgroundImage: `url(${imagePreview ? imagePreview : formData.image})`, backgroundSize: "cover", backgroundRepeat: "no-repeat", backgroundPosition: "center" }} id="userAvatar">

                                                </div>
                                                :
                                                <div className="profile-avatar" id="userAvatar">
                                                    {formData.firstName.charAt(0).toUpperCase() + formData.lastName.charAt(0).toUpperCase()}
                                                </div>
                                            }


                                            <h3 id="userName" className="mb-1">{formData.username}</h3>
                                            <p id="userRole" className="text-white-50 mb-0"></p>
                                        </div>
                                        <div className="p-4">
                                            <Form ref={profileForm} onSubmit={handleEditForm}>
                                                <div className=' form-grid align-items-end'>
                                                    <Form.Group className="mb-4" controlId="formBasicFname">
                                                        <Form.Label>Full Name</Form.Label>
                                                        <Form.Control disabled type="text" name="firstName" value={formData.firstName} placeholder='First name'
                                                            onInput={handleChange} required />
                                                        <Form.Text className="text-muted">
                                                        </Form.Text>
                                                    </Form.Group>
                                                    <Form.Group className="mb-4" controlId="formBasicLname">
                                                        <Form.Label> </Form.Label>

                                                        <Form.Control disabled type="text" name="lastName" value={formData.lastName} placeholder='Last name'
                                                            onInput={handleChange} required />
                                                        <Form.Text className="text-muted">
                                                        </Form.Text>
                                                    </Form.Group>
                                                </div>
                                                <Form.Group className="mb-4" controlId="formBasicMobile">
                                                    <Form.Label>Mobile</Form.Label>
                                                    <Form.Control disabled type="text" name='mobile' value={formData.mobile} placeholder='ex: 963 000 0000'
                                                        onInput={handleChange} required />
                                                    <Form.Text className="text-muted">
                                                    </Form.Text>
                                                </Form.Group>
                                                <Form.Group className="mb-4" controlId="formBasicUsername">
                                                    <Form.Label>Username</Form.Label>
                                                    <Form.Control disabled type="text" name='username' value={formData.username} placeholder='Username'
                                                        onInput={handleChange} required />
                                                    <Form.Text className="text-muted">
                                                    </Form.Text>
                                                </Form.Group>
                                                <Form.Group className="mb-4" controlId="formBasicEmail">
                                                    <Form.Label>Email</Form.Label>
                                                    <Form.Control disabled type="text" name='email' value={formData.email} placeholder=' Email address'
                                                        onInput={handleChange} required />
                                                    <Form.Text className="text-muted">
                                                    </Form.Text>
                                                </Form.Group>
                                                <Form.Group className="mb-5 position-relative" controlId="formBasicCurrentPassword">
                                                    <Form.Label>Current Password</Form.Label>
                                                    <Form.Control disabled ref={currentPasswordRef} name='currentPassword' type="password" value={formData.currentPassword} placeholder="Your password"
                                                        onInput={handleChange} />
                                                    <IoEyeOutline className='eye' onClick={handleCurrentPassword} />
                                                </Form.Group>
                                                <Form.Group className="mb-4" controlId="formBasicPhoto">
                                                    <div className='file-container'>
                                                        <div className='image-holder d-flex align-items-center justify-content-center'>
                                                            {formData.image ? (
                                                                <img
                                                                    src={imagePreview ? imagePreview : formData.image}
                                                                    alt="Profile preview"
                                                                    style={{ maxWidth: '100%', height: '100%', objectFit: 'cover' }}
                                                                />
                                                            ) : (
                                                                <img
                                                                    className='altimage'
                                                                    src='/Articula/images/image.png'
                                                                    alt="Default profile"
                                                                />
                                                            )}
                                                        </div>
                                                        <div className='d-flex flex-column'>
                                                            <Form.Label className='mb-3'>
                                                                Please upload square image, size less than 800 kb
                                                            </Form.Label>
                                                            <div className='file-div'>
                                                                <Form.Label className='file-label'>
                                                                    Choose File
                                                                </Form.Label>
                                                                <span>{imageSrc}</span>
                                                            </div>
                                                            <Form.Control
                                                                name='image'
                                                                className='d-none'
                                                                type="file"
                                                                accept="image/*"
                                                                onChange={handleImageUpload}
                                                                disabled
                                                            />
                                                        </div>
                                                    </div>
                                                </Form.Group>

                                                <Form.Group className="checkbox-input mb-5 d-flex align-items-center" controlId="formBasicCheckbox">
                                                    <Form.Check type="checkbox" disabled onChange={(e) => setShowPass(e.target.checked)} />
                                                    <Form.Label className='mb-0'>Change current password</Form.Label>
                                                </Form.Group>

                                                {showPass && (
                                                    <div className='form-grid password-div'>
                                                        <Form.Group className="mb-5 position-relative" controlId="formBasicPassword">
                                                            <Form.Label>New Password</Form.Label>
                                                            <Form.Control disabled={!showPass} ref={passwordRef} name='newPassword' type="password" value={formData.newPassword} placeholder="Create password"
                                                                onInput={handleChange} />
                                                            <IoEyeOutline className='eye' onClick={handlePass} />
                                                        </Form.Group>
                                                        <Form.Group className="mb-5  position-relative" controlId="formBasicConfirmPassword">
                                                            <Form.Label>Confirm Password</Form.Label>
                                                            <Form.Control disabled={!showPass} ref={confirmPasswordRef} name='confirmPassword' type="password" value={formData.confirmPassword} placeholder="Confirm password"
                                                                onInput={handleChange} />
                                                            <IoEyeOutline className='eye' onClick={handleConfirmPassword} />
                                                        </Form.Group>
                                                    </div>
                                                )}

                                                <div className="d-flex justify-content-between mt-4">
                                                    <button onClick={deleteProfile} type="button" id="deleteAccountBtn" disabled={actionLoading} className="btn btn-danger profile-delete-btn">
                                                        {actionLoading ? (
                                                            <>
                                                                <span id="submitText" className="btn-text">Deleting ...</span>
                                                            </>
                                                        ) : <span id="submitText" className="btn-text">Delete Account</span>}
                                                    </button>
                                                    <div ref={formActions} style={{ display: "none" }}>
                                                        <button onClick={cancelEdit} type="button" id="cancelEditBtn" className="btn profile-cancel-btn me-2" style={{ backgroundColor: "var(--grey-300)" }}>
                                                            Cancel
                                                        </button>
                                                        <button id="saveChanges" type="submit" disabled={actionLoading} className="btn save-btn" style={{ backgroundColor: "var(--orange)" }}>
                                                            {actionLoading ? (
                                                                <>
                                                                    <span id="submitText" className="btn-text">Saving ...</span>
                                                                </>
                                                            ) : <span id="submitText" className="btn-text">Save changes</span>}
                                                        </button>
                                                    </div>
                                                </div>
                                                {error && (
                                                    <div className="alert alert-danger text-center mt-4 fs-3">
                                                        {error}
                                                    </div>
                                                )}
                                            </Form>
                                        </div>
                                    </Col>
                                </Row>
                            </Container>
                        </div>
                        <Footer2 />
                    </div>)
            }
        </>
    )
}

export default MyAccount
