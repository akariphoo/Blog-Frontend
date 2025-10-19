import React, { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Card, Button, Container, Row, Col, Form } from 'react-bootstrap';
import BlogCard from './BlogCard';

const Blogs = () => {
    const [blogs, setBlogs] = useState([]);
    const [keyword, setKeyword] = useState('');

    const fetchBlogs = async () => {
        const res = await fetch("http://127.0.0.1:8000/api/blogs");
        const result = await res.json();
        setBlogs(result.datas);
    };

    useEffect(() => {
        fetchBlogs();
    }, []);

    const searchBlog = async (e) => {
        e.preventDefault(); // prevent page reload
        const res = await fetch("http://127.0.0.1:8000/api/blogs?keyword=" + keyword);
        const result = await res.json();
        setBlogs(result.datas);
    };

    const resetKeyword = () => {
        setKeyword('');
        fetchBlogs();
    }


    return (
        <Container className="my-4">
            <Form onSubmit={searchBlog}>
                <Row className="justify-content-center mb-4">
                    <Col md="auto">
                        <div className="d-flex align-items-center gap-2">
                            <Form.Control
                                type="text"
                                placeholder="Search blogs..."
                                value={keyword}
                                onChange={(e) => setKeyword(e.target.value)}
                                style={{ width: '250px' }} // Adjust width as needed
                            />
                            <Button type="submit" variant="primary">Search</Button>
                            <Button type="button" variant="danger" onClick={resetKeyword}>Reset</Button>
                        </div>
                    </Col>
                </Row>
            </Form>
            <Row>
                {
                    blogs && blogs.map((blog) => (
                        <BlogCard blogs={blogs} setBlogs={setBlogs} blog={blog} key={blog.id} />
                    ))
                }
            </Row>
        </Container>

    );
};

export default Blogs;
