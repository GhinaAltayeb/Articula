/* eslint-disable no-unused-vars */
import React, { useCallback, useEffect, useRef, useState } from 'react';

import NavbarComp from '../../Navbar/NavbarComp'
import Footer2 from '../../Layout/Footer/Footer2'
import ModalComp from '../../Modal/ModalComp'
import ArticleCardApi from '../../Components/ArticleCardApi/ArticleCardApi';
import { MainBtn } from '../../Components/Button/MainBtn';
import ArticleCard from '../../Components/ArticleCard/ArticleCard';
import MyPagination from '../../Components/Pagination/MyPagination'
import { useUser } from '../../../UseConext/UserContext';

import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import './MyArticles.css'
import ArticleManagement from '../../Components/ArticleManagement/ArticleManagement';
import { IoIosClose } from "react-icons/io";

function MyArticles() {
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
    filtering,
    searchInput,
    actionLoading,
    error,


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
    setArticles,
    setFiltering,
    setSearchInput,
    setError

  } = ArticleManagement()

  const { user } = useUser() || {};
  const { token = '' } = user || {};
  const [fetchError, setFetchError] = useState(null)
  const [loading, setLoading] = useState(false)
  const effectRan = useRef(false);
  // const [articles, setArticles] = useState()
  const [showModal, setShowModal] = useState(false);
  const [showModal2, setShowModal2] = useState(false);
  const [pager, setPager] = useState({
    current_page: 0,
    total_items: 0,
    total_pages: 1,
    items_per_page: 10
  })
  const timeoutRef = useRef(null)

  const handleEditClick = (article) => {
    initEditArticle(article)
    setShowModal(true);
  }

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
    if (effectRan.current === false) {
      fetchArticles()

      effectRan.current = true;
    }

    return () => {
      effectRan.current = true;
    };
  }, [edited, filtering, pager.items_per_page])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  })
  
  const fetchArticles = (page = 0) => {
    setFetchError(null)
    setLoading(true)

    let filter = ''
    if (filtering?.search) filter += `&search=${filtering.search.trim().toLowerCase()}`
    if (filtering?.category) filter += `&category=${filtering.category}`
    if (filtering?.tag) filter += `&tag=${filtering.tag}`
    if (filtering?.sort_order) filter += `&sort_order=${filtering.sort_order}`

    fetch(`https://tamkeen-dev.com/api/blogs-api-current-user?items_per_page=${pager.items_per_page}&page=${page}&sort_by=created_date${filter}`, {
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
        setArticles(data.rows)
        setPager(data.pager || {
          current_page: 0,
          total_items: 0,
          total_pages: 1,
          items_per_page: 10
        })
      })
      .catch(err => {
        setFetchError(err.message)
      })
      .finally(() => {
        console.log('fetch completed')
        setLoading(false)
      })
  }

  const handlePageClick = ({ selected }) => {
    fetchArticles(selected);
    window.scrollTo({ top: 0, behavior: 'smooth' })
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


  useEffect(() => {
    fetchArticles()
  }, [edited])

  
    // if(loading) return (
    //   <div className='w-10  d-flex justify-content-center align-items-center'>
    //     <span className="loader"></span>
    //   </div>
    // )
  

  const articleHtml = articles?.map((item, index) => {
    return <Col sm={6} lg={4} key={index}>
      <ArticleCardApi
        details={{
          field_image: item.field_image,
          title: item.title,
          body: item.body,
          date: item.created,
          id: item.id,
          author: item.author,
          field_tags: item.field_tags,
          field_gallery: item.field_gallery
        }}
        onEditClick={handleEditClick}
      />
    </Col>
  })
  return (
    <div className='d-flex flex-column h-100vh'>
      <NavbarComp />
      <div className='my-articles mb-auto'>
        <Container className='row-gap-40 d-flex flex-column'>
          <Row className='row-gap-3'>
            <Col className='title text-center d-flex justify-content-between ' md={12}>
              <h3>My Articles</h3>
              <MainBtn onClick={() => {
                initAddArticle()
                setShowModal2(true)
              }} classname="main-btn-2" title="Add new Article" />
            </Col>
            <Col className=''>
              <Form type="search" className='d-flex justify-content-between flex-wrap row-gap-4 filtering'>
                <Form.Group className="position-relative">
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
                <div className='d-flex gap-3'>
                  <Form.Group className="checkbox-input d-flex flex-column justify-content-center mb-4">
                    <Form.Select className='form-control'
                      name="tag"
                      onChange={(e) => {
                        setFiltering({ ...filtering, tag: e.target.value })
                      }}
                      value={filtering.tag}
                    >
                      <option  value="" >Filter By Tags</option>
                      {tags?.map(tag => (
                        <option key={tag.id} value={tag.id}>{tag.name}</option>
                      ))}
                    </Form.Select>
                  </Form.Group>
                  <Form.Group className="mb-4" controlId='gender'>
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
                  <Form.Group className="mb-4" controlId='gender'>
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
                  <Form.Group className="mb-4" controlId='gender'>
                    <Form.Select className='form-control'
                      onChange={(e) => {
                        setPager({ ...pager, items_per_page: e.target.value })
                      }}
                      value={pager.items_per_page}
                    >
                      <option disabled value="" >Items Per Page</option>
                      <option value="5">5</option>
                      <option value="10">10</option>
                      <option value="15">15</option>
                      <option value="20">20</option>
                      <option value="25">25</option>
                    </Form.Select>
                  </Form.Group>
                </div>
              </Form>
            </Col>
          </Row>
          <Row className='article-grid'>
            {loading && (
              <div className='w-10  d-flex justify-content-center align-items-center'>
                <span className="loader"></span>
              </div>
            )}

            {fetchError ? <div className="alert alert-danger text-center fs-3">
              {fetchError}
            </div> : ''}


            {!loading && !fetchError && (articleHtml)}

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
                    <Form.Text className="text-muted">
                    </Form.Text>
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
                    <Form.Text className="text-muted">
                    </Form.Text>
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
                        <Form.Text className="text-muted">
                        </Form.Text>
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
                      <Form.Text className="text-muted">
                      </Form.Text>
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
                    <Form.Text className="text-muted">
                    </Form.Text>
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
                    <Form.Text className="text-muted">
                    </Form.Text>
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
                    <Form.Text className="text-muted">
                    </Form.Text>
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
                        <Form.Text className="text-muted">
                        </Form.Text>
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
                    <Form.Text className="text-muted">
                    </Form.Text>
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
                      required
                    >
                      <option selected disabled value="" >Choose Category</option>
                      {categories.map(cat => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                      ))}
                    </Form.Select>
                    <Form.Text className="text-muted">
                    </Form.Text>
                  </Form.Group>
                </Form>
              )}
            </ModalComp>

            {!loading && !fetchError && (<MyPagination
              pager={pager}
              onPageChange={handlePageClick}
            />)}
          </Row>
        </Container>
      </div>
      <Footer2 />
    </div>
  )
}
export default MyArticles
