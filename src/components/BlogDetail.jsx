import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Row, Col, Card, Spinner } from 'react-bootstrap';

const BlogDetail = () => {
    const { id } = useParams();
    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchBlogDetail = async () => {
        try {
            const res = await fetch(`http://127.0.0.1:8000/api/blogs/${id}`);
            const result = await res.json();
            setBlog(result.data);
            setLoading(false);
        } catch (error) {
            console.error("Failed to fetch blog details:", error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBlogDetail();
    }, [id]);

    const showImage = (imagePath) => {
        return `http://127.0.0.1:8000/uploads/blogs/${imagePath}`;
    };

    if (loading) {
        return (
            <Container className="text-center mt-5">
                <Spinner animation="border" variant="primary" />
            </Container>
        );
    }

    if (!blog) {
        return (
            <Container className="text-center mt-5">
                <p>Blog not found.</p>
            </Container>
        );
    }

    return (
        <Container className="my-5">
            <Row className="justify-content-center">
                <Col md={8}>
                    <Card className="p-3">
                        <Row>
                            <Col md={4} className="d-flex align-items-center">
                                <Card.Img
                                    src={showImage(blog.image)}
                                    alt={blog.title}
                                    style={{ maxWidth: '100%', borderRadius: '8px' }}
                                />
                            </Col>
                            <Col md={8}>
                                <Card.Body>
                                    <Card.Title>{blog.title}</Card.Title>
                                    <Card.Text className="text-muted">
                                        <small>
                                            by <strong>{blog.author}</strong> | {blog.date}
                                        </small>
                                    </Card.Text>
                                    <Card.Text>
                                        <strong>Short Description:</strong> <br />
                                        {blog.short_description}
                                    </Card.Text>
                                    <Card.Text>
                                        <strong>Full Content:</strong> <br />
                                        {blog.description}
                                    </Card.Text>
                                </Card.Body>
                            </Col>
                        </Row>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default BlogDetail;
