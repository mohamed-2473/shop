import React, { useState } from 'react';
import { Card, Row, Col, Badge, Button } from 'react-bootstrap';

function Users({ users = [] }) {
    const [isAuth, setIsAuth] = useState(true);

    return (
        <div className="container py-4">
            <div className="d-flex justify-content-end mb-3">
                <Button variant={isAuth ? 'outline-danger' : 'outline-success'} onClick={() => setIsAuth(prev => !prev)}>
                    {isAuth ? 'Logout' : 'Login'}
                </Button>
            </div>
            <Row className="g-4">
                {isAuth ? users.map(user => (
                    <Col key={user.id} xs={12} sm={6} md={4}>
                        <Card className="h-100 feature-card">
                            <Card.Img variant="top" src={user.image} alt={user.name} />
                            <Card.Body>
                                <div className="d-flex align-items-center justify-content-between mb-2">
                                    <Card.Title className="mb-0">{user.name}</Card.Title>
                                    {user.isAdmin && <Badge bg="primary">Admin</Badge>}
                                </div>
                                <Card.Text className="text-muted mb-3">{user.email}</Card.Text>
                                <div className="d-flex gap-2">
                                    <Button variant="outline-primary" size="sm">Profile</Button>
                                    <Button variant="outline-secondary" size="sm">Message</Button>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                )) : <p>Please login to view users</p>
                }
            </Row>
        </div>
    );
}

export default Users;