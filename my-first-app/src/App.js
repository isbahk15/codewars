import React from 'react';
import { Container, Navbar, Nav, Card, Row, Col, Button } from 'react-bootstrap';

function App() {
  return (
    <>
      <div className="App">
        {/* Navbar with a Dark Theme */}
        <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
          <Container>
            <Navbar.Brand href="#home">My Portfolio</Navbar.Brand>
            <Nav className="me-auto">
              <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link href="#projects">Projects</Nav.Link>
            </Nav>
          </Container>
        </Navbar>

        <Container>
          <h1 className="text-center mb-5">Featured Projects</h1>

          {/* This Row and Col setup puts cards side-by-side on wide screens */}
          <Row>
            {/* Card 1 */}
            <Col md={4} className="mb-4">
              <Card>
                <Card.Img variant="top" src="https://via.placeholder.com/300x180?text=Project+1" />
                <Card.Body>
                  <Card.Title>Web Design</Card.Title>
                  <Card.Text>
                    A beautiful responsive website built with React and Bootstrap.
                  </Card.Text>
                  <Button variant="primary">View Details</Button>
                </Card.Body>
              </Card>
            </Col>

            {/* Card 2 */}
            <Col md={4} className="mb-4">
              <Card>
                <Card.Img variant="top" src="https://via.placeholder.com/300x180?text=Project+2" />
                <Card.Body>
                  <Card.Title>Mobile App</Card.Title>
                  <Card.Text>
                    An innovative mobile solution for tracking daily habits.
                  </Card.Text>
                  <Button variant="success">View Details</Button>
                </Card.Body>
              </Card>
            </Col>

            {/* Card 3 */}
            <Col md={4} className="mb-4">
              <Card>
                <Card.Img variant="top" src="https://via.placeholder.com/300x180?text=Project+3" />
                <Card.Body>
                  <Card.Title>Data Analysis</Card.Title>
                  <Card.Text>
                    A dashboard for visualizing complex data trends in real-time.
                  </Card.Text>
                  <Button variant="info" className="text-white">View Details</Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
}

export default App;