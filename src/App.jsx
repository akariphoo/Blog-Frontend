import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Navbar, Nav } from 'react-bootstrap';
import Blogs from './components/Blogs';
import { Route, Routes, Link } from 'react-router-dom';
import Contact from './components/Contact';
import CreateBlog from './components/CreateBlog';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import BlogDetail from './components/BlogDetail';
import BlogEdit from './components/BlogEdit';

function App() {
  return (
    <Container className="my-4">
      {/* Navbar with background color, padding, and customized link colors */}
      <Navbar bg="info" variant="light" expand="lg" className="mb-4 px-4">
        <Navbar.Brand as={Link} to="/">React Laravel Blog App</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/create">Create Blog</Nav.Link>
            <Nav.Link as={Link} to="/contact">Contact</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Navbar>

      {/* Routes for different components */}
      <Routes>
        <Route path='/' element={<Blogs />} />
        <Route path='/create' element={<CreateBlog />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/blogs/:id' element={<BlogDetail />} />
        <Route path='/blog/edit/:id' element={<BlogEdit />} />
      </Routes>
      <ToastContainer />
    </Container>

  );
}

export default App;
