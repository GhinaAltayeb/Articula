/* eslint-disable no-unused-vars */
import React, { useEffect } from 'react'
import ArticleCard from '../../../Components/ArticleCard/ArticleCard'
import '../Home.css'

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import LinkMore from '../Category/LinkMore';
import ArticleManagement from '../../../Components/ArticleManagement/ArticleManagement';
function ArticlSection() {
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

    useEffect(() => {
        fetchArticles(0, 10)
    }, [])
    const articlesHtml =
        articles?.map((item, index) => {
            const colorIndex = index % colors.length
            const { bgcolor, color } = colors[colorIndex]
            return <ArticleCard image={item.field_image} bgcolor={bgcolor} color={color} tags={item.field_tags} desc={item.title} author={item.author} />
        })
    return (
        <div className='article-section'>
            <Container className=' d-flex flex-column row-gap-40'>
                <Row>
                    <Col className='title text-center' md={12}>
                        <h3>Latest Articles</h3>
                    </Col>
                </Row>
                <Row className='position-relative'>

                    {fetchLoading && (
                            <div className='w-10 mb-12 d-flex justify-content-center align-items-center'>
                                <span className="loader"></span>
                            </div>
                    )}

                    {fetchError ? <div className="alert alert-danger text-center fs-3">
                        {fetchError}
                    </div> : ''}

                    <Col className='article-grid' md={12}>

                        {!fetchLoading && !fetchError && (articlesHtml)}
                        {/* <ArticleCard image="/Articula/images/Course Images (1).png" bgcolor="var(--secondary-100)" color="var(--secondary-700)" title="Development" desc="2021 Complete Python Bootcamp From Zero to Hero..." author="Mohammad Issa" />
                        <ArticleCard image="/Articula/images/Course Images (2).png" bgcolor="var(--success-100)" color="var(--success-700)" title="Business" desc="2021 Complete Python Bootcamp From Zero to Hero..." author="Mohammad Issa" />
                        <ArticleCard image="/Articula/images/Course Images (3).png" bgcolor="var(--secondary-100)" color="var(--secondary-700)" title="Marketing" desc="2021 Complete Python Bootcamp From Zero to Hero..." author="Mohammad Issa" />
                        <ArticleCard image="/Articula/images/Course Images (4).png" bgcolor="var(--error-100)" color="var(--error-700)" title="IT & Software" desc="2021 Complete Python Bootcamp From Zero to Hero..." author="Mohammad Issa" />
                        <ArticleCard image="/Articula/images/Course Images (5).png" bgcolor="var(--warning-100)" color="var(--warning-700)" title="Music" desc="2021 Complete Python Bootcamp From Zero to Hero..." author="Mohammad Issa" />
                        <ArticleCard image="/Articula/images/Course Images (6).png" bgcolor="var(--secondary-100)" color="var(--secondary-700)" title="Marketing" desc="2021 Complete Python Bootcamp From Zero to Hero..." author="Mohammad Issa" />
                        <ArticleCard image="/Articula/images/Course Images (7).png" bgcolor="var(--success-100)" color="var(--success-700)" title="Health & Fitness" desc="2021 Complete Python Bootcamp From Zero to Hero..." author="Mohammad Issa" />
                        <ArticleCard image="/Articula/images/Course Images (8).png" bgcolor="var(--primary-100)" color="var(--primary-700)" title="Design" desc="2021 Complete Python Bootcamp From Zero to Hero..." author="Mohammad Issa" />
                        <ArticleCard image="/Articula/images/Course Images (9).png" bgcolor="var(--warning-100)" color="var(--warning-700)" title="Lifestyle" desc="2021 Complete Python Bootcamp From Zero to Hero..." author="Mohammad Issa" /> */}
                    </Col>
                </Row>
            </Container>
        </div>
    )
}

export default ArticlSection
