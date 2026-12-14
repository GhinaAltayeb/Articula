/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { Link, NavLink } from 'react-router';
import NavbarComp from '../../Navbar/NavbarComp'
import Footer2 from '../../Layout/Footer/Footer2'
import { useUser } from '../../../UseConext/UserContext';
import Gallery from './Gallery/Gallery';
import ArticleManagement from '../../Components/ArticleManagement/ArticleManagement'

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Dropdown from 'react-bootstrap/Dropdown';
import Form from 'react-bootstrap/Form';

import { MdOutlineCalendarMonth } from "react-icons/md";
import { CgProfile } from "react-icons/cg";
import { BiCategory } from "react-icons/bi";
import { HiOutlineDotsVertical } from "react-icons/hi";

import './DetailedArticle.css'
import MyArticles from '../MyArticles/MyArticles';
import ModalComp from '../../Modal/ModalComp';
function DetailedArticle() {
    const {
        articles,
        editingArticle,
        newArticle,
        tags,
        categories,
        selectedTags,
        newSelectedTags,
        imageSrc,
        imagePreview,
        imageGallery,
        originalData,
        edited,
        deleted,
        error,
        actionLoading,
        loading,

        initAddArticle,
        initEditArticle,
        handleInputChange,
        handleNewArticleChange,
        handleImageUpload,
        handleMultipleImageUpload,
        addNewArticle,
        updateArticle,
        deleteArticle,

        setNewSelectedTags,
        setSelectedTags,
        setImagePreview,
        setImageGallery,
        setChanges,
        setArticles

    } = ArticleManagement()
    const { user, fetchCSRFToken, setUser } = useUser() || {}
    const { token = '' } = user || {}
    const navigate = useNavigate()

    const [article, setArticle] = useState({
        id: '',
        title: "",
        author: "",
        created: "",
        field_image: "",
        body: "",
        field_gallery: [],
        field_tags: [],
        field_category: ''
    })
    const [showModal, setShowModal] = useState(false);


    const [fetchError, setFetchError] = useState(null);
    const [fetchloading, setFetchLoading] = useState(false)

    const url = useLocation()
    const id = new URLSearchParams(url.search).get('id')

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

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    })

    useEffect(() => {
        setFetchLoading(true)
        fetch(`https://tamkeen-dev.com/api/node/${id}?_format=json`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Basic ${token}`
            },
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
                // console.log(data)
                setArticle({
                    id: data.nid[0].value,
                    title: data.title[0].value,
                    author: "",
                    created: data.created[0].value,
                    field_image: data.field_image[0].url,
                    body: data.body[0].value,
                    field_gallery: data.field_gallery.map(img => (img.url)),
                    field_tags: data.field_tags.map(tag => (tag.target_id)),
                    field_category: data.field_category[0].target_id
                })
            })
            .catch(err => {
                setFetchError(err.message)
            })
            .finally(() => {
                console.log('fetch completed')
                setFetchLoading(false)
            })
    }, [edited])


    const handleEditClick = (article) => {
        initEditArticle(article)
        setShowModal(true);
    }

    const handleSaveEdit = async (e) => {
        e.preventDefault()
        const success = await updateArticle()
        if (success) setShowModal(false)
    }

    if (deleted) {
        navigate('/my-articles')
    }
    
    return (
        <div className='d-flex flex-column h-100vh'>
            <NavbarComp />
            <div className='detailed-article position-relative mb-auto'>
                <Container className=''>
                    {(loading || fetchloading) && (
                        <Row className='row-gap-5'>
                            <div className='w-10  d-flex justify-content-center align-items-center'>
                                <span className="loader"></span>
                            </div>
                        </Row>
                    )}
                    {fetchError ? <div className="alert alert-danger text-center fs-3">
                        {fetchError}
                    </div> : ''}
                    {!loading && !fetchError && !fetchloading && (

                        <Row className='row-gap-5'>


                            <Col className='' lg={5}>
                                <Gallery details={{
                                    mainImage: article.field_image,
                                    field_gallery: article.field_gallery
                                }} />
                            </Col>
                            <Col className='d-flex justify-content-between gap-3' lg={7}>
                                <div className='d-flex content flex-column gap-3'>
                                    <h3 dangerouslySetInnerHTML={{ __html: article.title }}></h3>
                                    <div className="tags" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                        {article.field_tags?.map((tagId, index) => {
                                            const tag = tags.find(t => t.id == tagId);

                                            if (!tag) return null;

                                            const colorIndex = index % colors.length;
                                            const { bgcolor, color } = colors[colorIndex];

                                            return (
                                                <div key={index} className="tag" style={{ backgroundColor: bgcolor, color: color, }}>
                                                    {tag.name}
                                                </div>
                                            );
                                        })}
                                    </div>
                                    {
                                        /<\/?[a-z][\s\S]*>/i.test(article.body) ? (
                                            <p dangerouslySetInnerHTML={{ __html: article.body }}></p>
                                        ) : (
                                            <p>{article.body}</p>
                                        )
                                    }

                                    <div className='d-flex gap-5'>
                                        <h6 className='d-flex align-items-center mb-0'> <CgProfile /> {user.name}</h6>
                                        <h6 className='d-flex align-items-center mb-0'><MdOutlineCalendarMonth /> {new Date(article.created).toLocaleDateString()}</h6>
                                        {categories?.find(t => t.id == article.field_category) && (
                                            <h6 className='d-flex align-items-center mb-0'>
                                                <BiCategory />
                                                {categories.find(t => t.id == article.field_category).name}
                                            </h6>
                                        )}
                                    </div>
                                </div>
                                <Dropdown className=''>
                                    <Dropdown.Toggle className='d-flex align-items-center gap-3' variant="" id="dropdown-basic">
                                        <span><HiOutlineDotsVertical /></span>
                                        <div className='image' style={{ backgroundImage: "url(/Articula/images/Avatar.png)" }}>
                                        </div>
                                    </Dropdown.Toggle>
                                    <Dropdown.Menu>
                                        <Dropdown.Item onClick={() => handleEditClick(article)} >Edit</Dropdown.Item>
                                        <Dropdown.Item onClick={() => deleteArticle(id)}>Delete</Dropdown.Item>
                                    </Dropdown.Menu>
                                </Dropdown>
                            </Col>

                            <ModalComp show={showModal} actionLoading={actionLoading} Error={error} onHide={() => {
                                setShowModal(false)
                                setImagePreview('')
                            }}
                                onSave={handleSaveEdit}
                                title="Edit Article" >

                                {editingArticle && (
                                    <Form type="edit">
                                        <Form.Group className="mb-4">
                                            <Form.Label>Title</Form.Label>
                                            <Form.Control
                                                type="text"
                                                name="title"
                                                value={editingArticle.title || ''}
                                                onChange={handleInputChange}
                                            />
                                        </Form.Group>

                                        <Form.Group className="mb-4">
                                            <Form.Label>Body</Form.Label>
                                            <Form.Control
                                                as="textarea"
                                                rows={5}
                                                name="body"
                                                value={editingArticle.body || ''}
                                                onChange={handleInputChange}
                                            />
                                        </Form.Group>

                                        <Form.Group className="mb-4" controlId="formBasicPhoto">
                                            <Form.Label className=''>
                                                Main Image
                                            </Form.Label>
                                            <div className='file-container'>
                                                <div className='image-holder d-flex align-items-center justify-content-center'>
                                                    {editingArticle.field_image ? (
                                                        <img
                                                            src={imagePreview ? imagePreview : editingArticle.field_image}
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
                                                        <span>{imageSrc ? imageSrc : editingArticle.field_image.split('/').pop()}</span>
                                                    </div>
                                                    <Form.Control
                                                        name='field_image'
                                                        className='d-none'
                                                        type="file"
                                                        accept="image/*"
                                                        onChange={handleImageUpload}
                                                        required
                                                    />
                                                    {/* {loading && <div className="mt-2">Uploading image...</div>} */}
                                                </div>
                                            </div>
                                        </Form.Group>

                                        <Form.Group className="mb-4" controlId="formBasicGallery">
                                            <div className='d-flex flex-column mb-4'>
                                                <Form.Label className=''>
                                                    Gallery
                                                </Form.Label>
                                                <div className='file-div'>
                                                    <Form.Label className='file-label'>
                                                        Choose File
                                                    </Form.Label>
                                                    <span>{editingArticle.field_gallery?.length === 1 ? " 1 file choosen" : editingArticle.field_gallery.length > 1 ? `${editingArticle.field_gallery.length} files choosen` : "no files choosen"} </span>
                                                </div>
                                                <Form.Control
                                                    className='d-none'
                                                    type='file'
                                                    multiple
                                                    name="field_gallery"
                                                    onChange={handleMultipleImageUpload}
                                                />
                                            </div>
                                            <div className='d-flex gap-4'>
                                                {imageGallery?.length > 0 ? (
                                                    imageGallery.map((image, index) => (
                                                        <div key={`new-${index}`} className='image-holder d-flex align-items-center justify-content-center'>
                                                            <img
                                                                src={URL.createObjectURL(image)}
                                                                alt="New gallery preview"
                                                                style={{ maxWidth: '100%', height: '100%', objectFit: 'cover' }}
                                                                onLoad={() => URL.revokeObjectURL(image)}
                                                            />
                                                        </div>
                                                    ))
                                                ) : (
                                                    editingArticle?.field_gallery?.length > 0 ? (
                                                        editingArticle.field_gallery.map((image, index) => (
                                                            <div key={`existing-${index}`} className='image-holder d-flex align-items-center justify-content-center' >
                                                                <img
                                                                    src={image}
                                                                    alt="Existing gallery image"
                                                                    style={{ maxWidth: '100%', height: '100%', objectFit: 'cover' }}
                                                                />
                                                            </div>
                                                        ))
                                                    ) : (
                                                        <p className="text-muted">No gallery images</p>
                                                    )
                                                )}

                                            </div>
                                        </Form.Group>

                                        <Form.Group className="checkbox-input d-flex flex-column justify-content-center mb-4">
                                            <Form.Label className='mb-3'>Choose Tags</Form.Label>
                                            <div className='d-flex flex-wrap check-boxes'>
                                                {tags.length > 0 ? (
                                                    tags.map((tag) => (
                                                        <Form.Check
                                                            key={tag.id}
                                                            type="checkbox"
                                                            id={`tag-${tag.id}`}
                                                            label={tag.name}
                                                            checked={selectedTags.ids.includes(Number(tag.id))}
                                                            onChange={() => {
                                                                const numericTagId = Number(tag.id)
                                                                const currentName = tag.name

                                                                const isCurrentlySelected = selectedTags.ids.includes(numericTagId)
                                                                const newIds = isCurrentlySelected
                                                                    ? selectedTags.ids.filter(id => id !== numericTagId)
                                                                    : [...selectedTags.ids, numericTagId]

                                                                const newNames = newIds.map(id => {
                                                                    const foundTag = tags.find(t => Number(t.id) === id)
                                                                    return foundTag ? foundTag.name : null
                                                                }).filter(Boolean)

                                                                setSelectedTags({
                                                                    names: newNames,
                                                                    ids: newIds
                                                                })

                                                                if (originalData) {
                                                                    const originalTagIds = (originalData.field_tags || []).map(tag => {
                                                                        return Number(tag)
                                                                    }).filter(id => !isNaN(id))

                                                                    if (JSON.stringify(originalTagIds.sort()) !== JSON.stringify(newIds.sort())) {
                                                                        setChanges(prev => ({
                                                                            ...prev,
                                                                            field_tags: newIds.map(id => ({ target_id: id }))
                                                                        }));
                                                                    } else {
                                                                        setChanges(prev => {
                                                                            const { field_tags, ...rest } = prev
                                                                            return rest;
                                                                        });
                                                                    }
                                                                }
                                                            }}
                                                            name="field_tags"
                                                        />
                                                    ))
                                                ) : (
                                                    <p>No tags available</p>
                                                )}
                                            </div>
                                        </Form.Group>


                                        {/* <Form.Group className="mb-4" controlId='gender'>
                                <Form.Label>Category</Form.Label>
                                <Form.Select className='form-control'
                                    name="field_category"
                                    value={editingArticle.field_category || ""}
                                    onChange={handleInputChange}
                                >
                                    <option disabled value="" >Choose Category</option>
                                    {categories.map(cat => (
                                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                                    ))}
                                </Form.Select>
                            </Form.Group> */}
                                    </Form>
                                )}
                            </ModalComp>

                        </Row>
                    )}
                </Container>
            </div>
            <Footer2 />
        </div>
    )
}

export default DetailedArticle
