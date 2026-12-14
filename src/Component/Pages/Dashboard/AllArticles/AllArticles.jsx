/* eslint-disable no-unused-vars */
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { renderToString } from 'react-dom/server';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Sidebar from '../../../Sidebar/Sidebar';
import ModalComp from '../../../Modal/ModalComp';
import { MainBtn } from '../../../Components/Button/MainBtn';
import { useUser } from '../../../../UseConext/UserContext';

import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

import DataTable from 'datatables.net-react';
import DT from 'datatables.net-dt';
import 'datatables.net-select-dt';
import 'datatables.net-responsive-dt';
import 'datatables.net-responsive-dt/css/responsive.dataTables.css';

import { IoIosClose } from "react-icons/io";
import { MdEdit, MdDelete } from 'react-icons/md';

import './AllArticles.css';


import {
    GridRowModes,
    DataGrid,
    GridActionsCellItem,
    GridRowEditStopReasons,
    GridToolbarContainer,
    GridToolbarQuickFilter
} from '@mui/x-data-grid';
import ArticleManagement from '../../../Components/ArticleManagement/ArticleManagement';

export default function AllArticles() {
    const {
        articles,
        loading,
        error,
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
        myPager,
        start,
        end,
        total,
        isPaginationReady,
        actionLoading,
        fetchError,
        deleted,
        fetchLoading,
        edited,
        searchInput,
        filtering,

        initAddArticle,
        initEditArticle,
        handleInputChange,
        handleNewArticleChange,
        handleImageUpload,
        handleMultipleImageUpload,
        addNewArticle,
        updateArticle,
        deleteArticle,
        fetchArticles,
        renderPagination,

        setNewSelectedTags,
        setSelectedTags,
        setImagePreview,
        setImageGallery,
        setChanges,
        setSearchInput,
        setFiltering,
        setMyPager

    } = ArticleManagement()

    const [CSRFToken, setCSRFToken] = useState("");

    DataTable.use(DT);
    const tableRef = useRef();
    const addArticleBtn = useRef()
    const [tableData, setTableData] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [showModal2, setShowModal2] = useState(false);

    const timeoutRef = useRef(null)
    // const [pager, setPager] = useState({
    //     current_page: 0,
    //     total_items: 0,
    //     total_pages: 1,
    //     items_per_page: 10
    // })

    const handleSearch = useCallback((value) => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current)
        }

        timeoutRef.current = setTimeout(() => {
            setFiltering(prev => ({
                ...prev,
                search: value
            }))
        }, 500)
    }, [])

    const deleteSearch = () => {
        setSearchInput('')
        setFiltering({ ...filtering, search: '' })
    }

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    })

    useEffect(() => {
        const clickHandler = (e) => {
            if (e.target.classList.contains('edit-btn') || e.target.classList.contains('delete-btn')) {
                const id = e.target.getAttribute('data-id')
                if (!id) return

                if (e.target.classList.contains('edit-btn')) {
                    const article = articles.find(item => item.id == id)
                    if (article) {
                        initEditArticle(article)
                        setShowModal(true)
                    }
                } else if (e.target.classList.contains('delete-btn')) {
                    deleteArticle(id)
                }
            }
        }

        document.addEventListener('click', clickHandler)

        return () => {
            document.removeEventListener('click', clickHandler)
        }
    }, [articles])

    useEffect(() => {
        fetchArticles(myPager.current_page, myPager.items_per_page)
    }, [edited, deleted, filtering])

    const handleAddArticleClick = () => {
        initAddArticle()
        setShowModal2(true)
    }

    const handleSaveNewArticle = async (e) => {
        e.preventDefault()
        const success = await addNewArticle()
        if (success) setShowModal2(false)
    }

    const handleSaveEdit = async (e) => {
        e.preventDefault()
        const success = await updateArticle()
        if (success) setShowModal(false)
    }

    const ActionsCell = ({ row }) => (
        <div className='d-flex justify-content-center'>
            <button className="btn btn-sm edit-btn" data-id={row.id}>
                <MdEdit />
            </button>
            <button className="btn btn-sm delete-btn" data-id={row.id}>
                <MdDelete />
            </button>
        </div>
    )

    const columns = [
        {
            data: 'id',
            title: 'ID',
            // width: '60px',
        },
        {
            data: 'title',
            title: 'Title',
            // width: '180px',
            render: (data) => data || 'Untitled',
        },
        {
            data: 'author',
            title: 'Author',
            // width: '120px',
        },
        {
            data: 'created',
            title: 'Date',
            // width: '120px',
            render: (data) => data ? new Date(data.trim()).toLocaleDateString() : 'N/A'
        },
        {
            data: 'body',
            title: 'Content',
            // width: "300px",
            render: (data) => {
                const content = data || 'No content';
                return `<div class="content-preview">${content}</div>`;
            }
        },
        {
            data: 'field_image',
            title: 'Main Image',
            // width: '150px',
            render: (data) => {
                return data
                    ? `<img src="https://tamkeen-dev.com${data}" alt="Post" class="table-image" style="max-width: 100px;" />`
                    : `<span class="text-muted">None</span>`;
            }
        },
        {
            data: 'field_tags',
            title: 'Tags',
            // width: '150px',
            render: (data) => {
                if (!Array.isArray(data) || data.length === 0) {
                    return `<span class="text-muted">No tags</span>`;
                }
                return `<div class="tags-container">
                        ${data.map(tag => `<span class="tag-badge">${tag}</span>`).join('')}
                        </div>`;
            }
        },
        {
            data: null,
            title: 'Actions',
            orderable: false,
            searchable: false,
            render: (data, type, row) => renderToString(<ActionsCell row={row} />)

        }
    ]
    return (
        <Sidebar>
            <Container className="d-flex flex-column position-relative row-gap-40 all-articles">
                <Row className='mb-auto'>
                    <Col className="title text-center" md={12}>
                        <h3>Articles Management</h3>
                    </Col>
                </Row>
                {(loading || fetchLoading || !isPaginationReady) && (
                    <div className=' loader-container w-10 py-5 d-flex justify-content-center align-items-center'>
                        <span className="loader"></span>
                    </div>
                )}
                {fetchError && (
                    <div className="alert alert-danger text-center fs-3">
                        {fetchError}
                    </div>
                )}
                {isPaginationReady && !fetchError && !loading && !fetchLoading && (
                    <>
                        <Row className=''>
                            <MainBtn onClick={handleAddArticleClick} classname="main-btn-2 mb-3" title="Add new Article" />
                            <Form type="search" className='d-flex flex-column flex-lg-row justify-content-between align-items-lg-center filtering row-gap-4 mb-4'>
                                <Form.Group className="position-relative search-input">
                                    <Form.Control
                                        placeholder='Search by title / description'
                                        type="text"
                                        name="search"
                                        value={searchInput || ''}
                                        onInput={(e) => {
                                            setSearchInput(e.target.value);
                                            handleSearch(e.target.value);
                                        }}
                                        required
                                    />
                                    <IoIosClose className='close-icon' onClick={deleteSearch} />
                                </Form.Group>

                                <div className='d-flex align-items-center flex-wrap gap-3'>
                                    <Form.Group className="checkbox-input d-flex flex-column justify-content-center">
                                        <Form.Select className='form-control'
                                            name="tag"
                                            onChange={(e) => {
                                                setFiltering({ ...filtering, tag: e.target.value })
                                            }}
                                            value={filtering.tag}
                                        >
                                            <option value="" >Filter By Tags</option>
                                            {tags?.map(tag => (
                                                <option key={tag.id} value={tag.id}>{tag.name}</option>
                                            ))}
                                        </Form.Select>
                                    </Form.Group>
                                    <Form.Group className="" controlId='gender'>
                                        <Form.Select className='form-control'
                                            name="category"
                                            onChange={(e) => {
                                                setFiltering({ ...filtering, category: e.target.value })
                                            }}
                                            value={filtering.category}
                                        >
                                            <option value="" >Filter By Category</option>
                                            {categories.map(cat => (
                                                <option key={cat.id} value={cat.id}>{cat.name}</option>
                                            ))}
                                        </Form.Select>
                                    </Form.Group>
                                    <Form.Group className="" controlId='gender'>
                                        <Form.Select className='form-control'
                                            name="sort_order"
                                            onChange={(e) => {
                                                setFiltering({ ...filtering, sort_order: e.target.value })
                                            }}
                                            value={filtering.sort_order}
                                        >
                                            <option value="" >Filter By Order</option>
                                            <option value="DESC">Descending</option>
                                            <option value="ASC">Ascending</option>
                                        </Form.Select>
                                    </Form.Group>
                                    <label className='items-select d-flex gap-3'>
                                        Items per page:
                                        <select
                                            value={myPager.items_per_page}
                                            onChange={(e) => fetchArticles(0, parseInt(e.target.value))}
                                            className="form-select form-control-sm d-inline-block w-auto ml-2"
                                        >
                                            {[5, 10, 15, 20, 25, 30, 40, 50].map(size => (
                                                <option key={size} value={size}>{size}</option>
                                            ))}
                                        </select>
                                    </label>
                                </div>
                            </Form>

                            <DataTable
                                ref={tableRef}
                                data={articles}
                                columns={columns}
                                className="display nowrap styled-table"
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
                                        // search: "_INPUT_",
                                        // searchPlaceholder: "Search articles..."
                                    }
                                }}
                            >

                            </DataTable>
                            <div className="d-flex justify-content-center">
                                {renderPagination()}
                            </div>
                        </Row>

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
                                                        src={imagePreview ? imagePreview : `https://tamkeen-dev.com${editingArticle.field_image}`}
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

                                    <Form.Group className="mb-4">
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
                                                                src={`https://tamkeen-dev.com${image}`}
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
                                                        checked={selectedTags.names.includes(tag.name)}
                                                        onChange={() => {
                                                            const newNames = selectedTags.names.includes(tag.name)
                                                                ? selectedTags.names.filter(name => name !== tag.name)
                                                                : [...selectedTags.names, tag.name]

                                                            const newIds = selectedTags.ids.includes(tag.id)
                                                                ? selectedTags.ids.filter(id => id !== tag.id)
                                                                : [...selectedTags.ids, tag.id]

                                                            setSelectedTags({
                                                                names: newNames,
                                                                ids: newIds
                                                            })

                                                            if (originalData) {
                                                                const originalTags = originalData.field_tags || [];
                                                                if (JSON.stringify(originalTags.sort()) !== JSON.stringify(newNames.sort())) {
                                                                    setChanges(prev => ({
                                                                        ...prev,
                                                                        field_tags: newIds.map(id => ({ target_id: id }))
                                                                    }));
                                                                } else {
                                                                    setChanges(prev => {
                                                                        const { field_tags, ...rest } = prev;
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

                        <ModalComp show={showModal2} actionLoading={actionLoading} Error={error} onHide={() => setShowModal2(false)}
                            onSave={handleSaveNewArticle} title="Add New Article">
                            {newArticle && (
                                <Form type="add">
                                    <Form.Group className="mb-4">
                                        <Form.Label>Title</Form.Label>
                                        <Form.Control
                                            type="text"
                                            name="title"
                                            value={newArticle.title || ''}
                                            onInput={handleNewArticleChange}
                                            required
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-4">
                                        <Form.Label>Body</Form.Label>
                                        <Form.Control
                                            as="textarea"
                                            rows={5}
                                            name="body"
                                            value={newArticle.body || ''}
                                            onInput={handleNewArticleChange}
                                            required
                                        />
                                    </Form.Group>
                                    <Form.Group className="mb-4" controlId="formBasicPhoto">
                                        <div className='file-container'>
                                            <div className='image-holder d-flex align-items-center justify-content-center'>
                                                {imagePreview ? (
                                                    <img
                                                        src={imagePreview}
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
                                                    <span>{imageSrc}</span>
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

                                    <Form.Group className="mb-4">
                                        <Form.Label>Gallery</Form.Label>
                                        <Form.Control
                                            type='file'
                                            multiple
                                            name="field_gallery"
                                            onChange={handleMultipleImageUpload}
                                        />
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
                                                        onChange={() => {
                                                            setNewSelectedTags(prev => prev.includes(tag.id) ? prev.filter(id => id !== tag.id) : [...prev, tag.id]
                                                            )
                                                        }}
                                                        name="field_tags"
                                                    />
                                                ))
                                            ) : (
                                                <p>No tags available</p>
                                            )}
                                        </div>
                                    </Form.Group>


                                    <Form.Group className="mb-4" controlId='gender'>
                                        <Form.Label>Category</Form.Label>
                                        <Form.Select className='form-control'
                                            name="field_category"
                                            onChange={handleNewArticleChange}
                                        >
                                            <option selected disabled value="" >Choose Category</option>
                                            {categories.map(cat => (
                                                <option key={cat.id} value={cat.id}>{cat.name}</option>
                                            ))}
                                        </Form.Select>
                                    </Form.Group>
                                </Form>
                            )}
                        </ModalComp>
                    </>
                )}
            </Container>
        </Sidebar >
    );
}
