import React, { useEffect, useState } from 'react';
import { Form, Button, Container, Row, Col, Card } from 'react-bootstrap';
import { Link, useNavigate, useParams } from 'react-router-dom'; // For the Back button to navigate
import Editor from 'react-simple-wysiwyg';
import { useForm } from "react-hook-form"
import { toast } from 'react-toastify';

const BlogEdit = () => {

    const [html, setHtml] = useState('');
    const navigate = useNavigate();
    const [imageId, setImageId] = useState();
    const [blog, setBlog] = useState(null);
    const { id } = useParams();


    function onChange(e) {
        setHtml(e.target.value);
    }

    const handleFileSubmit = async (e) => {
        const file = e.target.files[0];
        const formData = new FormData();
        formData.append("image", file);

        const res = await fetch("http://127.0.0.1:8000/api/save-temp-image", {
            method: "POST",
            body: formData
        })

        const result = await res.json(); // ✅ correctly waits for the JSON body

        if (result.status === false) {
            alert(result.errors.image);
            e.target.value = null;
        }

        setImageId(result.image.id);
    }

    const {
        register,
        handleSubmit,
        watch,
        reset,
        formState: { errors },
    } = useForm();

    const formSubmit = async (data) => {
        const newData = {
            ...data,
            description: html
        };

        if (imageId) {
            newData.image_id = imageId;
        }

        const res = await fetch(`http://127.0.0.1:8000/api/blogs/${id}`, {
            method: "PUT",
            headers: {
                'Content-type': 'application/json'
            },
            body: JSON.stringify(newData)
        });

        const result = await res.json();

        if (result.status === true) {
            toast.success("Blog Updated Successfully!");
            navigate('/');
        } else {
            toast.error(result.message || "Update failed");
            console.error("Validation errors:", result.errors);
        }
    };


    const showImage = (imagePath) => {
        return `http://127.0.0.1:8000/uploads/blogs/${imagePath}`;
    };

    const fetchBlog = async () => {
        try {
            const res = await fetch(`http://127.0.0.1:8000/api/blogs/${id}`);
            const result = await res.json();
            setBlog(result.data);
            setHtml(result.data.description);
            reset(result.data);
        } catch (error) {
            console.error("Failed to fetch blog details:", error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBlog();
    }, [id]);

    return (
        <Container className="mt-4">
            <Row className="justify-content-center">
                <Col xs={12} md={8} lg={6}>
                    <Card>
                        <Card.Body>
                            <Row className="mb-4">
                                <Col xs={6}>
                                    <h2>Create New Blog</h2>
                                </Col>
                                <Col xs={6} className="text-end">
                                    <Link to="/" className="btn btn-outline-primary">
                                        Back
                                    </Link>
                                </Col>
                            </Row>

                            <Form onSubmit={handleSubmit(formSubmit)}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Title</Form.Label>
                                    <Form.Control className={` ${errors.title && 'is-invalid'} `} type="text" placeholder="Enter blog title" {...register('title', { required: true })} />
                                    {errors.title && <p className='invalid-feedback'>Title is required</p>}
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Short Description</Form.Label>
                                    <Form.Control type="textarea" placeholder="Enter short description" {...register('short_description')} />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Description</Form.Label>
                                    <Editor value={html} containerProps={{ style: { height: '300px' } }}
                                        onChange={onChange} />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Image</Form.Label>
                                    <Form.Control type="file" onChange={handleFileSubmit} />
                                    {blog?.image && (
                                        <img
                                            src={showImage(blog.image)}
                                            alt="Current blog"
                                            className="img-fluid mt-2"
                                            style={{ maxHeight: "200px" }}
                                        />
                                    )}

                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Author</Form.Label>
                                    <Form.Control type="text" className={` ${errors.author && 'is-invalid'} `} placeholder="Enter author name" {...register('author', { required: true })} />
                                    {errors.author && <p className='invalid-feedback'>Author field is required</p>}

                                </Form.Group>

                                <Button variant="success" type="submit" className="w-100">
                                    Update Blog
                                </Button>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    )
}

export default BlogEdit