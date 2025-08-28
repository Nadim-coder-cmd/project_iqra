import React from 'react';
import { Container, Nav, Navbar, NavDropdown } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import img from '../images/iqra.webp';

export const DashboardNav = () => {
    const navigate = useNavigate();

    return (
    <Navbar expand="lg" id="nav" className="bg-body-tertiary">
      <img src={img} style={{height:50}} onClick={() => navigate("/")} alt="no image found"/>
            <Container>
              <Navbar.Brand onClick={() => navigate("/")}>Iqra Foundation</Navbar.Brand>
              <Navbar.Toggle aria-controls="basic-navbar-nav" />
              <Navbar.Collapse id="basic-navbar-nav">
                <Nav className="me-auto">
                  <Nav.Link onClick={() => navigate("/about")}>About</Nav.Link>
                  <Nav.Link onClick={() => navigate("/courses")}>Services/Courses</Nav.Link>
                  <Nav.Link onClick={() => navigate("/registration")}>Registration</Nav.Link>
                  <NavDropdown title="Dropdown" id="basic-nav-dropdown">
                    <NavDropdown.Item href="#action/3.1">Action</NavDropdown.Item>
                    <NavDropdown.Item href="#action/3.2">Another action</NavDropdown.Item>
                    <NavDropdown.Item href="#action/3.3">Something</NavDropdown.Item>
                    <NavDropdown.Divider />
                    <NavDropdown.Item href="#action/3.4">Separated link</NavDropdown.Item>
                  </NavDropdown>
                </Nav>
              </Navbar.Collapse>
            </Container>
          </Navbar> )
}