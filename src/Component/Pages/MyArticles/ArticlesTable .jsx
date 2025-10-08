/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Pagination, Badge } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

const ArticlesTable = () => {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showEditModal, setShowEditModal] = useState(false);
    const [currentArticle, setCurrentArticle] = useState(null);
    const [pagination, setPagination] = useState({
        currentPage: 1,
        itemsPerPage: 10,
        totalItems: 0,
        totalPages: 1
    });

    // Sample data - replace with actual API call
    const fetchArticles = async (page = 1) => {
        setLoading(true);
        try {
            // Simulate API call with your sample data
            const sampleData = {
                rows: [
                    {
                        id: 10,
                        title: "ttttttttt",
                        uid: "tamkeen",
                        created: "2025-05-11\n",
                        image: "",
                        body: "yyyyyyyyyyyy",
                        field_gallery: "",
                        field_tags: []
                    },
                    // ... include all your sample articles here ...
                ],
                pager: {
                    current_page: 0,
                    total_items: 6,
                    total_pages: 1,
                    items_per_page: 10
                }
            };

            setArticles(sampleData.rows);
            setPagination({
                currentPage: sampleData.pager.current_page + 1,
                itemsPerPage: sampleData.pager.items_per_page,
                totalItems: sampleData.pager.total_items,
                totalPages: sampleData.pager.total_pages
            });
        } catch (error) {
            console.error("Error fetching articles:", error);
            alert("Failed to load articles");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchArticles();
    }, []);

    const handleEditClick = (article) => {
        setCurrentArticle(article);
        setShowEditModal(true);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setCurrentArticle(prev => ({ ...prev, [name]: value }));
    };

    const handleTagsChange = (e) => {
        const tags = e.target.value.split(',').map(tag => tag.trim());
        setCurrentArticle(prev => ({ ...prev, field_tags: tags }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Update local state (replace with actual API call)
            setArticles(prev => prev.map(article =>
                article.id === currentArticle.id ? currentArticle : article
            ));

            setShowEditModal(false);
            alert("Article updated successfully!");
        } catch (error) {
            console.error("Error updating article:", error);
            alert("Failed to update article");
        }
    };

    const handlePageChange = (page) => {
        fetchArticles(page);
    };

    const formatDate = (dateString) => {
        if (!dateString) return '';
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    const truncateText = (text, length = 50) => {
        if (!text) return '';
        const cleanText = text.replace(/<[^>]*>/g, '');
        return cleanText.length > length
            ? cleanText.substring(0, length) + '...'
            : cleanText;
    };

    if (loading) {
        return (
            <div className="container py-5 text-center">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
                <p>Loading articles...</p>
            </div>
        );
    }

    return (
        <div className="container py-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h1>Articles</h1>
                <Button variant="primary">
                    <i className="fas fa-plus me-2"></i>Create New
                </Button>
            </div>

            <div className="table-responsive">
                <Table striped bordered hover>
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Author</th>
                            <th>Date</th>
                            <th>Tags</th>
                            <th>Preview</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {articles.map(article => (
                            <tr key={article.id}>
                                <td>
                                    {article.image && (
                                        <img
                                            src={article.image}
                                            alt={article.title}
                                            className="me-2"
                                            style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                                        />
                                    )}
                                    {article.title}
                                </td>
                                <td>{article.uid}</td>
                                <td>{formatDate(article.created)}</td>
                                <td>
                                    {article.field_tags?.map(tag => (
                                        <Badge key={tag} bg="secondary" className="me-1">
                                            {tag}
                                        </Badge>
                                    ))}
                                </td>
                                <td>{truncateText(article.body)}</td>
                                <td>
                                    <Button
                                        variant="outline-primary"
                                        size="sm"
                                        className="me-2"
                                    >
                                        <i className="fas fa-eye"></i>
                                    </Button>
                                    <Button
                                        variant="outline-secondary"
                                        size="sm"
                                        onClick={() => handleEditClick(article)}
                                    >
                                        <i className="fas fa-edit"></i>
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </div>

            {pagination.totalPages > 1 && (
                <div className="d-flex justify-content-center mt-4">
                    <Pagination>
                        <Pagination.First
                            onClick={() => handlePageChange(1)}
                            disabled={pagination.currentPage === 1}
                        />
                        <Pagination.Prev
                            onClick={() => handlePageChange(pagination.currentPage - 1)}
                            disabled={pagination.currentPage === 1}
                        />

                        {[...Array(pagination.totalPages)].map((_, index) => (
                            <Pagination.Item
                                key={index + 1}
                                active={index + 1 === pagination.currentPage}
                                onClick={() => handlePageChange(index + 1)}
                            >
                                {index + 1}
                            </Pagination.Item>
                        ))}

                        <Pagination.Next
                            onClick={() => handlePageChange(pagination.currentPage + 1)}
                            disabled={pagination.currentPage === pagination.totalPages}
                        />
                        <Pagination.Last
                            onClick={() => handlePageChange(pagination.totalPages)}
                            disabled={pagination.currentPage === pagination.totalPages}
                        />
                    </Pagination>
                </div>
            )}

            {/* Edit Modal */}
            <Modal show={showEditModal} onHide={() => setShowEditModal(false)} size="lg">
                <Modal.Header closeButton>
                    <Modal.Title>Edit Article</Modal.Title>
                </Modal.Header>
                <Form onSubmit={handleSubmit}>
                    <Modal.Body>
                        {currentArticle && (
                            <>
                                <Form.Group className="mb-3">
                                    <Form.Label>Title</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="title"
                                        value={currentArticle.title}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Body</Form.Label>
                                    <Form.Control
                                        as="textarea"
                                        rows={8}
                                        name="body"
                                        value={currentArticle.body}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </Form.Group>

                                <Row>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Image URL</Form.Label>
                                            <Form.Control
                                                type="text"
                                                name="image"
                                                value={currentArticle.image || ''}
                                                onChange={handleInputChange}
                                            />
                                        </Form.Group>
                                    </Col>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Tags (comma separated)</Form.Label>
                                            <Form.Control
                                                type="text"
                                                value={currentArticle.field_tags?.join(', ') || ''}
                                                onChange={handleTagsChange}
                                            />
                                        </Form.Group>
                                    </Col>
                                </Row>
                            </>
                        )}
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={() => setShowEditModal(false)}>
                            Cancel
                        </Button>
                        <Button variant="primary" type="submit">
                            Save Changes
                        </Button>
                    </Modal.Footer>
                </Form>
            </Modal>
        </div>
    );
};

export default ArticlesTable;