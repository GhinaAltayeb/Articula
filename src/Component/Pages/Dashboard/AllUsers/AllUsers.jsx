/* eslint-disable no-unused-vars */
import React, { useEffect, useRef, useState } from 'react';
import { renderToString } from 'react-dom/server';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Sidebar from '../../../Sidebar/Sidebar';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import DataTable from 'datatables.net-react';
import DT from 'datatables.net-dt';
import 'datatables.net-select-dt';
import 'datatables.net-responsive-dt';
import 'datatables.net-responsive-dt/css/responsive.dataTables.css';
import './AllUsers.css';
import ModalComp from '../../../Modal/ModalComp';
import { MainBtn } from '../../../Components/Button/MainBtn';
import { useUser } from '../../../../UseConext/UserContext';

import { GrFormNext } from "react-icons/gr";
import { GrFormPrevious } from "react-icons/gr";
import { IoEyeOutline } from "react-icons/io5";
import { MdEdit, MdDelete } from 'react-icons/md';


function AllUsers() {
    const { user, fetchCSRFToken, setUser } = useUser() || {};
    const { id, csrf_token = '', token = '' } = user || {};
    const [userId, setUserId] = useState("");
    const [error, setError] = useState(null)
    const [fetchError, setFetchError] = useState(null)

    const [message, setMessage] = useState()

    const [actionLoading, setActionLoading] = useState(false);
    const [fetchLoading, setFetchLoading] = useState(false);

    const [imageSrc, setImageSrc] = useState("No File Chosen");
    const [imagePreview, setImagePreview] = useState("");
    DataTable.use(DT);
    const tableRef = useRef();
    const [tableData, setTableData] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [showModal2, setShowModal2] = useState(false);
    const [editingArticle, setEditingArticle] = useState({
        "name": "",
        "mail": "",
        "field_mobile": "",
        "field_name": "",
        "field_surname": "",
        "field_gender": "",
        "currentPassword": "",
        "user_picture": null,
    });
    const [editedData, setEditedData] = useState(null);
    const [originalData, setOriginalData] = useState(null);
    const [newArticle, setNewArticle] = useState({
        "name": "",
        "mail": "",
        "field_mobile": "",
        "field_name": "",
        "field_surname": "",
        "field_gender": "",
        "pass": "",
        "confirmPass": "",
        "user_picture": null,
    })
    const [edited, setEdited] = useState(false)
    const [deleted, setDeleted] = useState(false)

    const [myPager, setMyPager] = useState({
        current_page: 0,
        total_items: 0,
        total_pages: 1,
        items_per_page: 10
    })
    const [isPaginationReady, setIsPaginationReady] = useState(false)
    const [range, setRange] = useState({ start: 0, end: 0, total: 0 })

    const passwordRef = useRef()
    const confirmPasswordRef = useRef()
    const currentPasswordRef = useRef();

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    })

    useEffect(() => {
        fetchUsers(myPager.current_page, myPager.items_per_page)
    }, [edited, deleted])

    useEffect(() => {
        setRange(calculateDisplayRange())
    }, [myPager])

    useEffect(() => {
        const tableEl = document.querySelector('.dataTable');
        if (!tableEl) return;

        const clickHandler = (e) => {
            const id = e.target.getAttribute('data-id');
            setUserId(id)
            if (e.target.classList.contains('edit-btn')) {
                const article = tableData.find(item => item.uid == id);
                console.log(article)
                setEditingArticle(article);
                setOriginalData(article)
                setShowModal(true)
                setError(null)
            }
            if (e.target.classList.contains('delete-btn')) {
                if (window.confirm(`Delete user with ID: ${id}?`)) {
                    deleteProfile(id)
                }
                else {
                    return
                }
            }
        };

        tableEl.addEventListener('click', clickHandler);
        return () => tableEl.removeEventListener('click', clickHandler);
    }, [tableData]);

    const fetchUsers = (page = 0, perPage = myPager.items_per_page) => {
        setFetchLoading(true)
        setIsPaginationReady(false)

        fetch(`https://tamkeen-dev.com/api/users-list?page=${page}&items_per_page=${perPage}`, {
            headers: {
                Authorization: `Basic ${token}`,
                'Content-Type': 'application/json'
            }
        })
            .then(response => {
                if (!response.ok) {
                    return response.json().then(serverError => {
                        throw new Error(serverError.message)
                    })
                }
                return response.json()
            })
            .then(data => {
                console.log(data)
                setTableData(data.rows || [])
                setMyPager({
                    current_page: data.pager?.current_page || 0,
                    total_items: data.pager?.total_items || 0,
                    total_pages: data.pager?.total_pages || 1,
                    items_per_page: data.pager?.items_per_page || perPage
                });
            })
            .catch(err => {
                setFetchError(err.message)
            })
            .finally(() => {
                setFetchLoading(false)
                setIsPaginationReady(true)
                console.log("fetch ended")
            })
    }

    const renderPagination = () => {
        if (!myPager || myPager.total_items <= 0) return null

        const totalPages = myPager.total_pages || 1
        const currentPage = myPager.current_page || 0

        return (
            <div className="dataTables_paginate paging_simple_numbers">
                <button
                    className="paginate_button previous"
                    onClick={() => fetchUsers(currentPage - 1)}
                    disabled={currentPage <= 0}
                >
                    <GrFormPrevious />
                </button>

                {Array.from({ length: totalPages }, (_, i) => i).map(page => (
                    <button
                        key={page}
                        className={`paginate_button ${currentPage === page ? 'current' : ''}`}
                        onClick={() => fetchUsers(page)}
                    >
                        {page + 1}
                    </button>
                ))}

                <button
                    className="paginate_button next"
                    onClick={() => fetchUsers(currentPage + 1)}
                    disabled={currentPage >= totalPages - 1}
                >
                    <GrFormNext />
                </button>
            </div>
        )
    }

    const calculateDisplayRange = () => {
        if (!myPager || myPager.total_items === 0) {
            return {
                start: 0,
                end: 0,
                total: 0
            };
        }

        const currentPage = myPager.current_page || 0
        const itemsPerPage = myPager.items_per_page || 10
        const totalItems = myPager.total_items || 0

        const start = (currentPage * itemsPerPage) + 1
        const end = Math.min(
            (currentPage + 1) * itemsPerPage,
            totalItems
        );

        return {
            start,
            end,
            total: totalItems
        }
    };

    const { start, end, total } = calculateDisplayRange()

    const handleSave = async (e) => {
        setActionLoading(true)
        setError(null)
        e.preventDefault()
        const type = e.target.closest('.modal-dialog').getAttribute('type')
        if (type === "edit") {

            const csrf_token = await fetchCSRFToken()

            let newImageId = null
            if (editedData.user_picture) {
                newImageId = await uploadMainImage()
            }

            const payload = {};
            if (editedData.field_name) payload.field_name = [{ value: editedData.field_name }];
            if (editedData.field_surname) payload.field_surname = [{ value: editedData.field_surname }];
            if (editedData.mail) {
                payload.mail = [{ value: editedData.mail }]
                if (!editedData.currentPassword) {
                    setError("You should put your current password")
                    setActionLoading(false)
                    return
                }
            }
            if (editedData.field_mobile) payload.field_mobile = [{ value: editedData.field_mobile }];
            if (editedData.field_gender) payload.field_gender = [{ target_id: editedData.field_gender }];
            if (editedData.name) payload.name = [{ value: editedData.name }];
            // if (editedData.pass) payload.pass = [{ value: editedData.pass }];
            if (newImageId) {
                payload.user_picture = [{ target_id: newImageId }]
            }
            fetch(`https://tamkeen-dev.com/api/user/${userId}?_format=json`, {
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
                    console.log(data)
                    setEdited(prev => !prev);
                    setShowModal(false);
                })
                .catch(err => {
                    setError(err.message)
                    setEditingArticle(originalData)
                })
                .finally(() => {
                    setActionLoading(false);
                    setEditedData({})
                    console.log("fetch ended")
                })
        }
        else if (type === 'add') {
            setError(null)
            setMessage(null)

            if (newArticle.pass !== newArticle.confirmPass) {
                setError("the passwords does not match")
                return
            }

            const requestBody = {
                name: {
                    value: newArticle.name
                },
                mail: {
                    value: newArticle.mail
                },
                field_mobile: {
                    value: newArticle.field_mobile
                },
                field_name: {
                    value: newArticle.field_name
                },
                field_surname: {
                    value: newArticle.field_surname
                },
                field_gender: {
                    target_id: newArticle.field_gender
                },
                pass: {
                    value: newArticle.pass
                },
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
                        return response.json().then(serverError => {
                            throw new Error(serverError.message || "Resgitration Failed")
                        })
                    }
                    return response.json()
                })
                .then(data => {
                    console.log(data)
                    setMessage('The account have been created successfully,check the email to activate it')

                    setNewArticle({
                        "name": "",
                        "mail": "",
                        "field_mobile": "",
                        "field_name": "",
                        "field_surname": "",
                        "field_gender": "",
                        "pass": "",
                        "confirmPass": "",
                        "user_picture": null,
                    })
                    // setShowModal2(false)
                    // setEdited(prev => !prev)
                })
                .catch(err => {
                    setError(err.message)
                    console.log(err)
                })
                .finally(() => {
                    console.log('fetch completed')
                    setActionLoading(false)
                })
        }
        console.log('Saving:', editingArticle);
    }

    const handlePass = (passRef) => {
        if (passRef.current.value) {
            if (passRef.current.type === "password") {
                passRef.current.type = "text"
            }
            else {
                passRef.current.type = "password"
            }
        }
    }

    const handleInputChange = (e) => {
        const type = e.target.closest('form').getAttribute('type')
        const { name, value } = e.target;
        if (type === "edit") {
            if (name === 'mail') {
                currentPasswordRef.current.setAttribute('required', '')
            }
            if (name === 'currentPassword') {
                setEditedData(prev => ({ ...prev, [name]: value }))
            }
            if (originalData && originalData[name] !== value) {
                setEditedData(prev => ({ ...prev, [name]: value }))
            }
            else {
                setEditedData(prev => {
                    const newChanges = { ...prev }
                    delete newChanges[name]
                    return newChanges
                })
            }
            setEditingArticle(prev => ({
                ...prev,
                [name]: value
            }));
            console.log("send ")
            console.log(editedData)
        }
        else {
            setNewArticle(prev => ({
                ...prev,
                [name]: value
            }));
        }
    };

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

        setEditingArticle(prev => ({
            ...prev,
            user_picture: file,
        }));

        setEditedData(prev => ({
            ...prev,
            user_picture: file,
        }));
    }

    const uploadMainImage = async () => {
        if (!editedData.user_picture) return null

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
                body: editedData.user_picture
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

    const deleteProfile = async (user_id) => {
        setActionLoading(true)
        setError(null)
        const csrf_token = await fetchCSRFToken()
        fetch(`https://tamkeen-dev.com/api/user/${user_id}?_format=json`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRF-Token': csrf_token,
                'Authorization': `Basic ${token}`
            },
        })
            .then(response => {
                if (response.status === 204) {
                    return null
                }
                if (!response.ok) {
                    return response.json().then(serverError => {
                        throw new Error(serverError.message)
                    })
                }
                return response.json()
            })
            .then(data => {
                setDeleted(prev => !prev)
            })
            .catch(err => setError(err.message))
            .finally(() => {
                setActionLoading(false)
                console.log("fetch ended")
            })
    }

    const ActionsCell = ({ row }) => (
        <div className='d-flex justify-content-center'>
            <button className="btn btn-sm edit-btn" data-id={row.uid}>
                <MdEdit />
            </button>
            <button className="btn btn-sm delete-btn" data-id={row.uid}>
                <MdDelete />
            </button>
        </div>
    )
    
    const columns = [
        {
            data: 'uid',
            title: 'UID',
            // width: '60px',
        },
        {
            data: 'name',
            title: 'Username',
            // width: '180px',
            render: (data) => data || '--',
        },
        {
            data: 'field_name',
            title: 'Fname',
            // width: '120px',
        },
        {
            data: 'field_surname',
            title: 'Lname',
            // width: '120px',
        },
        {
            data: 'mail',
            title: 'Email',
            // width: '120px',
        },
        {
            data: 'field_mobile',
            title: 'Mobile',
            // width: '120px',
        },
        {
            data: 'field_gender',
            title: 'Gender',
            // width: '120px',
            // render: (data) => {
            //     return data ? (data === "9" ? 'Male' : (data === "10" ? 'Female' : '--')) : '--'
            // }
            render: (data) => {
                return data ? data : '--'
            }
        },
        {
            data: 'created',
            title: 'Date',
            // width: '120px',
            render: (data) => {
                if (!data) return 'N/A'
                const match = data.match(/datetime="([^"]+)"/)
                if (!match) return 'N/A'
                const date = new Date(match[1])
                return date.toLocaleDateString() || 'N/A'
            }
        },
        {
            data: 'user_picture',
            title: 'Picture',
            // width: '150px',
            render: (data) => {
                const match = data.match(/src="([^"]+)"/)
                const src = match ? match[1] : null
                return src
                    ? `<img loading="lazy" src="https://tamkeen-dev.com${src}" alt="Post" class="table-image" style="max-width: 100px;" />`
                    : `<span class="text-muted">None</span>`;
            }
        },
        {
            data: null,
            title: 'Actions',
            orderable: false,
            searchable: false,
            // render: (data, type, row) => `
            //     <button class="btn btn-sm btn-primary edit-btn" data-id="${row.uid}">${<MdEdit />}</button>
            //     <button class="btn btn-sm btn-danger delete-btn" data-id="${row.uid}">Delete</button>
            // `
            render: (data, type, row) => renderToString(<ActionsCell row={row} />)
        }
    ]

    return (
        <Sidebar>
            <Container className="d-flex flex-column row-gap-40 allUsers">
                <Row>
                    <Col className="title text-center" md={12}>
                        <h3>Users Management</h3>
                    </Col>
                </Row>
                {fetchLoading && !isPaginationReady && (
                    <div className="text-center py-5">
                        <div className=' loader-container w-10 py-5 d-flex justify-content-center align-items-center'>
                            <span className="loader"></span>
                        </div>
                    </div>
                )}
                {fetchError && (
                    <div className="alert alert-danger text-center fs-3">
                        {fetchError}
                    </div>
                )}
                {isPaginationReady && !fetchLoading && !fetchError && (
                    <>
                        <Row>
                            <Col xs={12} className='d-flex justify-content-between align-items-center mb-4'>
                                <MainBtn onClick={() => {
                                    setMessage(null)
                                    setShowModal2(true)
                                }} classname="main-btn-2" title="Add new user" />
                                <label className='items-select d-flex gap-3'>
                                    Items per page:
                                    <select
                                        value={myPager.items_per_page}
                                        onChange={(e) => fetchUsers(0, parseInt(e.target.value))}
                                        className="form-select form-control-sm d-inline-block w-auto ml-2"
                                    >
                                        {[5, 10, 15, 20, 25, 30, 40, 50].map(size => (
                                            <option key={size} value={size}>{size}</option>
                                        ))}
                                    </select>
                                </label>
                            </Col>
                            <DataTable
                                ref={tableRef}
                                data={tableData}
                                columns={columns}
                                className="display nowrap  styled-table"
                                options={{
                                    responsive: true,
                                    processing: true,
                                    paging: false,
                                    dom: 'lrtip',
                                    language: {
                                        info: total === 0
                                            ? "No entries to show"
                                            : `Showing ${start} to ${end} of ${total} entries`,
                                        infoEmpty: "No entries to show",
                                        loadingRecords: "Loading...",
                                        zeroRecords: "No matching records found",
                                    }
                                }}
                            >
                                {/* <thead>
                                    <tr>
                                        <th>UID</th>
                                        <th>Username</th>
                                        <th>Fname</th>
                                        <th>Lname</th>
                                        <th>Email</th>
                                        <th>Mobile</th>
                                        <th>Gender</th>
                                        <th>Date</th>
                                        <th>Picture</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead> */}
                            </DataTable>
                            <div className="d-flex justify-content-center">
                                {renderPagination()}
                            </div>
                        </Row>

                        <ModalComp type="edit" show={showModal} actionLoading={actionLoading} Error={error} onHide={() => setShowModal(false)}
                            onSave={handleSave} title="Edit Article">
                            {editingArticle && (
                                <Form type="edit">
                                    <Form.Group className="mb-3">
                                        <Form.Label>Username</Form.Label>
                                        <Form.Control
                                            type="text"
                                            name="name"
                                            value={editingArticle.name || ''}
                                            onChange={handleInputChange}
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-3">
                                        <Form.Label>First Name</Form.Label>
                                        <Form.Control
                                            type="text"
                                            name="field_name"
                                            value={editingArticle.field_name || ''}
                                            onChange={handleInputChange}
                                        />
                                    </Form.Group>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Last Name</Form.Label>
                                        <Form.Control
                                            type="text"
                                            name="field_surname"
                                            value={editingArticle.field_surname || ''}
                                            onChange={handleInputChange}
                                        />
                                    </Form.Group>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Email</Form.Label>
                                        <Form.Control
                                            type="email"
                                            name="mail"
                                            value={editingArticle.mail || ''}
                                            onChange={handleInputChange}
                                        />
                                    </Form.Group>
                                    <Form.Group className="mb-3 position-relative" controlId="formBasicCurrentPassword">
                                        <Form.Label>Current Password</Form.Label>
                                        <Form.Control ref={currentPasswordRef} name='currentPassword' type="password" value={editingArticle.currentPassword} placeholder="Your password"
                                            onInput={handleInputChange} />
                                        <IoEyeOutline className='eye' onClick={() => {
                                            handlePass(currentPasswordRef)
                                        }} />
                                    </Form.Group>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Mobile</Form.Label>
                                        <Form.Control
                                            type="text"
                                            name="field_mobile"
                                            value={editingArticle.field_mobile || ''}
                                            onChange={handleInputChange}
                                        />
                                    </Form.Group>
                                    <Form.Group className="mb-3" controlId='gender'>
                                        <Form.Label>Gender</Form.Label>
                                        <Form.Select className='form-control'
                                            name="field_gender"
                                            value={editingArticle.field_gender || ''}
                                            onChange={handleInputChange}
                                        >
                                            <option disabled value="" >Choose Gender</option>
                                            <option value="9">Male</option>
                                            <option value="10">Female</option>
                                        </Form.Select>
                                    </Form.Group>
                                    <Form.Group className="mb-4" controlId="formBasicPhoto">
                                        <div className='file-container'>
                                            <div className='image-holder d-flex align-items-center justify-content-center'>
                                                {editingArticle.user_picture ? (
                                                    <img
                                                        src={
                                                            editingArticle.user_picture && typeof editingArticle.user_picture === 'string'
                                                                ? (
                                                                    editingArticle.user_picture.match(/src="([^"]+)"/)
                                                                        ? `https://tamkeen-dev.com${editingArticle.user_picture.match(/src="([^"]+)"/)[1]}`
                                                                        : imagePreview || null
                                                                )
                                                                : imagePreview || null
                                                        }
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
                                                <Form.Label className=''>
                                                    Please upload square image, size less than 800 kb
                                                </Form.Label>
                                                <div className='file-div'>
                                                    <Form.Label className='file-label'>
                                                        Choose File
                                                    </Form.Label>
                                                    <span>{imageSrc === "No File Chosen" ? '' : imageSrc}</span>
                                                </div>
                                                <Form.Control
                                                    name='user_picture'
                                                    className='d-none'
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={handleImageUpload}
                                                />
                                            </div>
                                        </div>
                                    </Form.Group>
                                </Form>
                            )}
                        </ModalComp>
                        <ModalComp type="add" show={showModal2} actionLoading={actionLoading} Error={error} Success={message} onHide={() => setShowModal2(false)}
                            onSave={handleSave} title="Add New User">
                            {newArticle && (
                                <Form type="add" className='addUserForm'>
                                    <div className='form-grid align-items-end'>
                                        <Form.Group className="mb-4" controlId="formBasicFname">
                                            <Form.Label>Full Name</Form.Label>
                                            <Form.Control type="text" value={newArticle.field_name} placeholder='First name'
                                                onInput={(e) => {
                                                    setNewArticle({ ...newArticle, 'field_name': e.target.value })
                                                }} required />
                                            <Form.Text className="text-muted">
                                            </Form.Text>
                                        </Form.Group>
                                        <Form.Group className="mb-4" controlId="formBasicLname">
                                            <Form.Label> </Form.Label>

                                            <Form.Control type="text" value={newArticle.field_surname} placeholder='Last name'
                                                onInput={(e) => {
                                                    setNewArticle({ ...newArticle, 'field_surname': e.target.value })
                                                }} required />
                                            <Form.Text className="text-muted">
                                            </Form.Text>
                                        </Form.Group>
                                    </div>
                                    <Form.Group className="mb-4" controlId="formBasicMobile">
                                        <Form.Label>Mobile</Form.Label>
                                        <Form.Control type="text" value={newArticle.field_mobile} placeholder='ex: 963 000 0000'
                                            onInput={(e) => {
                                                setNewArticle({ ...newArticle, 'field_mobile': e.target.value })
                                            }} required />
                                        <Form.Text className="text-muted">
                                        </Form.Text>
                                    </Form.Group>
                                    <Form.Group className="mb-4" controlId="formBasicUsername">
                                        <Form.Label>Username</Form.Label>
                                        <Form.Control type="text" value={newArticle.name} placeholder='Username'
                                            onInput={(e) => {
                                                setNewArticle({ ...newArticle, 'name': e.target.value })
                                            }} required />
                                        <Form.Text className="text-muted">
                                        </Form.Text>
                                    </Form.Group>
                                    <Form.Group className="mb-4" controlId="formBasicEmail">
                                        <Form.Label>Email</Form.Label>
                                        <Form.Control type="text" value={newArticle.mail} placeholder=' Email address'
                                            onInput={(e) => {
                                                setNewArticle({ ...newArticle, 'mail': e.target.value })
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
                                                checked={newArticle.field_gender === "9"}
                                                onChange={(e) =>
                                                    setNewArticle({ ...newArticle, field_gender: e.target.value })
                                                }
                                            />
                                            <Form.Check
                                                inline
                                                label="Female"
                                                name="group1"
                                                type="radio"
                                                id={`inline-radio-2`}
                                                value="10"
                                                checked={newArticle.field_gender === "10"}
                                                onChange={(e) =>
                                                    setNewArticle({ ...newArticle, field_gender: e.target.value })
                                                }
                                            />
                                        </div>
                                        <Form.Text className="text-muted">
                                        </Form.Text>
                                    </Form.Group>
                                    <div className=' form-grid'>
                                        <Form.Group className="mb-5 position-relative" controlId="formBasicPassword">
                                            <Form.Label>Password</Form.Label>
                                            <Form.Control ref={passwordRef} type="password" value={newArticle.pass} placeholder="Create password"
                                                onInput={(e) => {
                                                    setNewArticle({ ...newArticle, 'pass': e.target.value })
                                                }} required />
                                            <IoEyeOutline className='eye' onClick={() => handlePass(passwordRef)} />
                                        </Form.Group>
                                        <Form.Group className="mb-5  position-relative" controlId="formBasicConfirmPassword">
                                            <Form.Label>Confirm Password</Form.Label>
                                            <Form.Control ref={confirmPasswordRef} type="password" value={newArticle.confirmPass} placeholder="Confirm password"
                                                onInput={(e) => {
                                                    setNewArticle({ ...newArticle, 'confirmPass': e.target.value });
                                                    setError(e.target.value !== newArticle.pass ? "passwords does not match" : '')
                                                }} required />
                                            <IoEyeOutline className='eye' onClick={() => handlePass(confirmPasswordRef)} />
                                            {/* {errors.passwordMatch && (
                                            <Form.Text className="text-danger">
                                                Passwords do not match
                                            </Form.Text>
                                        )} */}
                                        </Form.Group>
                                    </div>
                                </Form>
                            )}
                        </ModalComp>
                    </>
                )}
            </Container>
        </Sidebar>
    );
}

export default AllUsers;