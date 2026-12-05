import { Navbar, Nav, Container } from 'react-bootstrap'
import { Link, Outlet } from 'react-router-dom'

function MainLayout() {
  return (
    <>
      <Navbar bg="dark" variant="dark" expand="md">
        <Container>
          <Navbar.Brand as={Link} to="/">Toko Plastik Mama Elisa</Navbar.Brand>
          <Navbar.Toggle aria-controls="menu" />
          <Navbar.Collapse id="menu">
            <Nav className="ms-auto">
              <Nav.Link as={Link} to="/">Barang</Nav.Link>
              <Nav.Link as={Link} to="/penjualan">Penjualan</Nav.Link>
              <Nav.Link as={Link} to="/barang-masuk">Barang Masuk</Nav.Link>
              <Nav.Link as={Link} to="/laporan">Laporan</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <Container className="mt-4">
        <Outlet />
      </Container>
    </>
  )
}

export default MainLayout