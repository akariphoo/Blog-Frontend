import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Card, Button, Container, Row, Col } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';

const BlogCard = ({ blog, blogs, setBlogs }) => {

    const showImage = (img) => {
        return (img) ? "http://127.0.0.1:8000/uploads/blogs/" + img : "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80";
    }

    const deleteBlog = async (id) => {
        if (confirm("Are you sure to delete blog!")) {
            const res = await fetch(`http://127.0.0.1:8000/api/blogs/${id}`, {
                method: "DELETE",
            });

            const newBlogs = blogs.filter((blog) => blog.id != id);
            setBlogs(newBlogs);

            toast("Blog Deleted Successfully");
        }
    }
    return (
        <Col md={4}>
            <Card className="mb-4 h-100 d-flex flex-column">
                <Card.Img
                    variant="top"
                    src={showImage(blog.image)}
                    alt="Blog Image"
                    style={{ objectFit: 'cover', height: '200px' }}
                />
                <Card.Body className="d-flex flex-column">
                    <Card.Title>{blog.title}</Card.Title>
                    <Card.Text className="flex-grow-1">{blog.short_description}</Card.Text>

                    <div className="d-flex flex-wrap gap-2 mt-auto">
                        <Link to={`/blogs/${blog.id}`} className="btn btn-sm btn-primary">
                            <i className="bi bi-eye"></i> View
                        </Link>
                        <Link to={`/blog/edit/${blog.id}`} className="btn btn-sm btn-warning">
                            <i className="bi bi-pencil-square"></i> Edit
                        </Link>
                        <button onClick={() => deleteBlog(blog.id)} className="btn btn-sm btn-danger">
                            <i className="bi bi-trash"></i> Delete
                        </button>
                    </div>
                </Card.Body>
            </Card>
        </Col>
    )

}

export default BlogCard