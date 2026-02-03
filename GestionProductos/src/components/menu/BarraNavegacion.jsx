import React from "react";
import { Navbar, Container, Nav, Dropdown } from "react-bootstrap";

function TopNavbar() {
  return (
    <Navbar
      expand="lg"
      fixed="top"
      style={{
        background: "#646cff",
        padding: "0.5rem 1rem",
      }}
      className="shadow-sm"
    >
      <Container fluid>
        <Nav className="ms-auto d-flex align-items-center">
          <Dropdown align="end">
            <Dropdown.Toggle
              variant="link"
              id="dropdown-profile"
              className="d-flex align-items-center text-white text-decoration-none"
              style={{ boxShadow: "none" }}
            >
              <img
                src="/src/assets/img/default-avatar.png"
                alt="user"
                style={{
                  borderRadius: "50%",
                  width: "40px",
                  height: "40px",
                  marginRight: "8px",
                }}
              />
              <span className="fw-semibold">Jessica Jones</span>
            </Dropdown.Toggle>

            <Dropdown.Menu>
              <Dropdown.Item href="/perfil">Perfil</Dropdown.Item>
              <Dropdown.Divider />
              <Dropdown.Item onClick={() => alert("Cerrando sesión...")}>
                Cerrar Sesión
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </Nav>
      </Container>
    </Navbar>
  );
}

export default TopNavbar;
