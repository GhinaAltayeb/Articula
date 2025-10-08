/* eslint-disable no-unused-vars */
import React from 'react'
import { useState, useEffect } from 'react'
import { useUser } from '../../../UseConext/UserContext'

import { GrFormNext } from "react-icons/gr";
import { GrFormPrevious } from "react-icons/gr";
function ArticleManagement() {
    const { user, fetchCSRFToken } = useUser() || {}
    const { token = '' } = user || {}

    const [articles, setArticles] = useState([])
    const [loading, setLoading] = useState(false)
    const [actionLoading, setActionLoading] = useState(false)
    const [fetchLoading, setFetchLoading] = useState(false)
    const [error, setError] = useState(null)
    const [fetchError, setFetchError] = useState(false)

    const [edited, setEdited] = useState(false)
    const [deleted, setDeleted] = useState(false)

    const [editingArticle, setEditingArticle] = useState(null)
    const [originalData, setOriginalData] = useState(null)
    const [changes, setChanges] = useState({})

    const [newArticle, setNewArticle] = useState({
        title: '',
        body: '',
        author: '',
        field_image: '',
        field_gallery: [],
        field_category: ''
    })
    const [newSelectedTags, setNewSelectedTags] = useState([])

    const [imageSrc, setImageSrc] = useState("No File Chosen")
    const [imagePreview, setImagePreview] = useState("")
    const [mainImage, setMainImage] = useState(null)
    const [imageGallery, setImageGallery] = useState([])
    const [imageChanges, setImageChanges] = useState({
        field_image: null,
        field_gallery: null
    })

    const [tags, setTags] = useState([]);
    const [categories, setCategories] = useState([])
    const [selectedTags, setSelectedTags] = useState({
        names: [],
        ids: []
    })

    const [myPager, setMyPager] = useState({
        current_page: 0,
        total_items: 0,
        total_pages: 1,
        items_per_page: 10
    })
    const [isPaginationReady, setIsPaginationReady] = useState(false)
    const [searchInput, setSearchInput] = useState()
    const [filtering, setFiltering] = useState({
        "search": '',
        "tag": '',
        "category": '',
        "sort_order": ''
    })

    const renderPagination = () => {
        if (!myPager || myPager.total_items <= 0) return null;

        const totalPages = myPager.total_pages || 1
        const currentPage = myPager.current_page || 0

        return (
            <div className="dataTables_paginate paging_simple_numbers">
                <button
                    className="paginate_button previous"
                    onClick={() => fetchArticles(currentPage - 1)}
                    disabled={currentPage <= 0}
                >
                    <GrFormPrevious />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i).map(page => (
                    <button
                        key={page}
                        className={`paginate_button ${currentPage === page ? 'current' : ''}`}
                        onClick={() => fetchArticles(page)}
                    >
                        {page + 1}
                    </button>
                ))}
                <button
                    className="paginate_button next"
                    onClick={() => fetchArticles(currentPage + 1)}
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
            }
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
    }

    const { start, end, total } = calculateDisplayRange()

    const fetchArticles = (page = 0, perPage = myPager.items_per_page) => {
        
        setFetchLoading(true)
        setFetchError(null)
        setIsPaginationReady(false)

        let filter = ''
        if (filtering?.search) filter += `&search=${filtering.search.trim().toLowerCase()}`
        if (filtering?.category) filter += `&category=${filtering.category}`
        if (filtering?.tag) filter += `&tag=${filtering.tag}`
        if (filtering?.sort_order) filter += `&sort_order=${filtering.sort_order}`
        fetch(`https://tamkeen-dev.com/api/blogs-api?items_per_page=${perPage}&page=${page}&sort_by=created_date${filter}`, {
            headers: {
                Authorization: `Basic ${token}`,
                'Content-Type': 'application/json'
            }
        })
            .then(response => {
                if (!response.ok) {
                    return response.json().then(serverError => {
                        throw new Error(serverError.message || "Something went wrong")
                    })
                }
                return response.json()
            })
            .then(data => {
                setArticles(data.rows || [])
                console.log(data)
                setMyPager({
                    current_page: data.pager?.current_page || 0,
                    total_items: data.pager?.total_items || 0,
                    total_pages: data.pager?.total_pages || 1,
                    items_per_page: data.pager?.items_per_page || perPage
                })
                // console.log(data.rows)

            })
            .catch(err => {
                setFetchError(err.message)
            })
            .finally(() => {
                setFetchLoading(false);
                console.log("fetch ended")
                setIsPaginationReady(true);
            })
    }

    const fetchTagsAndCategories = async () => {
        setLoading(true)
        setError(null)
        try {
            const [tagsResponse, categoriesResponse] = await Promise.all([
                fetch('https://tamkeen-dev.com/api/terms/tags', {
                    headers: { 'Content-Type': 'application/json' }
                }),
                fetch('https://tamkeen-dev.com/api/terms/category', {
                    headers: { 'Content-Type': 'application/json' }
                })
            ])

            if (!tagsResponse.ok || !categoriesResponse.ok) {
                let tagsError, categoriesError
                await tagsResponse.json().then(serverError => tagsError = serverError.message)
                await categoriesResponse.json().then(serverError => categoriesError = serverError.message)
                throw new Error(tagsError || categoriesError || 'Something went wrong')
            }

            const [tagsData, categoriesData] = await Promise.all([
                tagsResponse.json(),
                categoriesResponse.json()
            ]);

            setTags(tagsData);
            setCategories(categoriesData)
        } catch (err) {
            setError(err.message)
            console.log(err.message)
        } finally {
            setLoading(false)
        }
    }

    const handleInputChange = (e) => {
        const { name, value } = e.target

        setEditingArticle(prev => ({
            ...prev,
            [name]: value
        }))

        if (originalData && originalData[name] !== value) {
            setChanges(prev => ({ ...prev, [name]: value }))
        } else {
            setChanges(prev => {
                const newChanges = { ...prev };
                delete newChanges[name];
                return newChanges;
            })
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
            setError('Image must be smaller than 800KB')
            return
        }

        const imgUrl = URL.createObjectURL(file)
        setImagePreview(imgUrl)
        setImageSrc(file.name)
        setMainImage(file)
        setImageChanges(prev => ({ ...prev, field_image: file }))
    }

    const handleMultipleImageUpload = (event) => {
        if (event.target.files.length > 0) {
            const files = Array.from(event.target.files)
            setImageGallery(files)
            setImageChanges(prev => ({ ...prev, field_gallery: files }))
        }
    }

    const uploadMainImage = async () => {
        if (!mainImage) return null
        setError(null)
        const csrf_token = await fetchCSRFToken()
        try {
            const response = await fetch('https://tamkeen-dev.com/api/file/upload/node/blog/field_image?_format=json', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/octet-stream',
                    'Content-Disposition': `file; filename="${mainImage.name}"`,
                    'X-CSRF-Token': csrf_token,
                    'Authorization': `Basic ${token} `
                },
                body: mainImage
            });

            if (!response.ok) {
                await response.json().then(serverError => {
                    throw new Error(serverError.message || "Something went wrong")
                })
            }

            return (await response.json()).fid[0].value
        } catch (err) {
            setError(err.message)
            console.error("Main image upload error:", err.message)
            return null
        }
    }

    const uploadImageGallery = async () => {
        setError(null)
        if (imageGallery.length === 0) return []
        const csrf_token = await fetchCSRFToken()
        const uploadPromises = imageGallery.map(async (image) => {
            try {
                const response = await fetch('https://tamkeen-dev.com/api/file/upload/node/blog/field_gallery?_format=json', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/octet-stream',
                        'Content-Disposition': `file; filename="${image.name}"`,
                        'X-CSRF-Token': csrf_token,
                        'Authorization': `Basic ${token} `
                    },
                    body: image
                });

                if (!response.ok) {
                    await response.json().then(serverError => {
                        throw new Error(serverError.message || "Something went wrong")
                    })
                }

                return (await response.json()).fid[0].value
            } catch (err) {
                console.error(`Error uploading ${image.name}: `, err.message)
                setError(`Error uploading ${image.name}: ${err.message}`)
                return null;
            }
        })

        return (await Promise.all(uploadPromises)).filter(id => id !== null)
    }

    const normalizeTags = (fieldTags, allTags = []) => {
        if (!fieldTags || !Array.isArray(fieldTags) || !allTags || !Array.isArray(allTags)) {
            return { names: [], ids: [] }
        }

        if (fieldTags.length === 0) {
            return { names: [], ids: [] }
        }

        const safeAllTags = allTags.map(tag => ({
            ...tag,
            id: Number(tag.id),
            name: String(tag.name || '')
        })).filter(tag => !isNaN(tag.id))

        if (fieldTags.every(tag => !isNaN(tag))) {
            const numericTags = fieldTags.map(tag => Number(tag))
            const names = numericTags.map(tagId => {
                const foundTag = safeAllTags.find(t => t.id === tagId)
                return foundTag ? foundTag.name : null
            }).filter(name => name !== null)

            return {
                names,
                ids: fieldTags
            };
        }

        if (fieldTags.every(tag => typeof tag === 'string')) {
            const ids = fieldTags.map(tagName => {
                const foundTag = safeAllTags.find(t =>
                    t.name.toLowerCase() === tagName.toLowerCase().trim()
                );
                return foundTag ? foundTag.id : null
            }).filter(id => id !== null)

            return {
                names: fieldTags,
                ids
            };
        }

        return { names: [], ids: [] }
    }

    const initEditArticle = (article) => {
        const { names, ids } = normalizeTags(article.field_tags, tags)
        setSelectedTags({
            names: names || [],
            ids: ids
        })

        setEditingArticle({
            ...article,
            field_gallery: typeof (article.field_gallery) === 'string' ? article.field_gallery.split(',').map(img => img.trim()) : article.field_gallery ? article.field_gallery : []
        })
        setError(null)
        setOriginalData(article)
        setChanges({})
        setImageSrc(article.field_image ? null : "No File Chosen")
        setImagePreview("")
        setMainImage(null)
        setImageGallery([])
        setImageChanges({
            field_image: null,
            field_gallery: null
        })
    }

    const updateArticle = async () => {
        setActionLoading(true)
        setError(null)

        try {

            const csrf_token = await fetchCSRFToken()
            let newImageId = null
            let newGalleryIds = []

            if (imageChanges.field_image) {
                newImageId = await uploadMainImage()
                if (!newImageId) return false
            }

            if (imageChanges.field_gallery) {
                newGalleryIds = await uploadImageGallery()
                if (!newGalleryIds) return false
            }

            const payload = {
                type: [{ target_id: "blog" }],
                ...(changes.title && { title: [{ value: editingArticle.title }] }),
                ...(changes.body && { body: [{ value: editingArticle.body, format: "full_html" }] }),
                ...(newImageId && { field_image: [{ target_id: newImageId }] }),
                ...(newGalleryIds.length > 0 && { field_gallery: newGalleryIds.map(id => ({ target_id: id })) }),
                ...(changes.field_tags && { field_tags: selectedTags.ids.map(id => ({ target_id: id })) })
            }
            // console.log(payload)

            const response = await fetch(`https://tamkeen-dev.com/api/node/${editingArticle.id}?_format=json`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-Token': csrf_token,
                    'Authorization': `Basic ${token}`
                },
                body: JSON.stringify(payload)
            })

            if (!response.ok) {
                response.json().then(serverError => {
                    throw new Error(serverError.message)
                })
            }

            setEdited(prev => !prev)
            return true
        } catch (err) {
            setError(err.message)
            console.log(err.message)
            return false
        } finally {
            setActionLoading(false)
        }
    }

    const initAddArticle = () => {
        setNewArticle({
            title: '',
            body: '',
            author: '',
            field_image: '',
            field_gallery: [],
            field_category: ''
        })
        setError(null)
        setNewSelectedTags([])
        setImageSrc("No File Chosen")
        setImagePreview("")
        setMainImage(null)
        setImageGallery([])
    }

    const handleNewArticleChange = (e) => {
        const { name, value } = e.target
        setNewArticle(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const addNewArticle = async () => {
        setActionLoading(true)
        setError(null)

        try {
            const [mainImageId, galleryIds] = await Promise.all([
                uploadMainImage(mainImage),
                uploadImageGallery(imageGallery)
            ])

            if (!mainImageId && (!galleryIds || galleryIds.length === 0)) {
                return false
            }

            const csrf_token = await fetchCSRFToken()

            const articlePayload = {
                type: [{ target_id: "blog" }],
                title: [{ value: newArticle.title }],
                body: [{ value: newArticle.body, format: "basic_html" }],
                ...(mainImageId && { field_image: [{ target_id: mainImageId }] }),
                field_gallery: (galleryIds || []).map(id => ({ target_id: id })),
                field_tags: newSelectedTags.map(tagId => ({ target_id: tagId })),
                field_category: [{ target_id: newArticle.field_category }]
            }

            const response = await fetch('https://tamkeen-dev.com/api/node?_format=json', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-Token': csrf_token,
                    'Authorization': `Basic ${token}`
                },
                body: JSON.stringify(articlePayload)
            })

            if (!response.ok) {
                await response.json().then(serverError => {
                    throw new Error(serverError.message || "Something went wrong")
                })
            }
            setEdited(prev => !prev)
            return true
        } catch (err) {
            setError(err.message)
            return false
        } finally {
            setActionLoading(false)
        }
    }

    const deleteArticle = async (article_id) => {
        if (!window.confirm(`Delete article with ID: ${article_id}?`)) {
            return
        }
        setLoading(true)
        const csrf_token = await fetchCSRFToken();
        fetch(`https://tamkeen-dev.com/api/node/${article_id}?_format=json`, {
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
                setLoading(false)
                console.log("fetch ended")
            })
    }


    useEffect(() => {
        fetchTagsAndCategories()
    }, [])

    return {
        articles,
        loading,
        error,
        editingArticle,
        originalData,
        changes,
        newArticle,
        newSelectedTags,
        imageSrc,
        imagePreview,
        mainImage,
        imageGallery,
        imageChanges,
        tags,
        categories,
        selectedTags,
        edited,
        myPager,
        start,
        end,
        total,
        isPaginationReady,
        filtering,
        searchInput,
        actionLoading,
        deleted,
        fetchError,
        fetchLoading,

        setNewArticle,
        setNewSelectedTags,
        setEditingArticle,
        setSelectedTags,
        setImagePreview,
        setImageGallery,
        setChanges,
        setArticles,
        setMyPager,
        setFiltering,
        setSearchInput,
        setError,
        setDeleted,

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
        renderPagination
    }
}

export default ArticleManagement
