import React, { useState } from 'react';
import { Form, Button, Card, Container } from 'react-bootstrap';

function AddUser({ onAddUser }) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name.trim() || !email.trim()) {
            return;
        }
        const newUser = {
            name: name.trim(),
            email: email.trim(),
            image: 'https://via.placeholder.com/150',
            isAdmin: false,
        };
        if (typeof onAddUser === 'function') {
            onAddUser(newUser);
        }
        setName('');
        setEmail('');
    };

    return (
        <Container className="py-4">
            <Card className="mx-auto" style={{ maxWidth: 520 }}>
                <Card.Body>
                    <h2 className="h4 mb-4">Add User</h2>
                    <Form onSubmit={handleSubmit}>
                        <Form.Group className="mb-3" controlId="userName">
                            <Form.Label>Name</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Enter name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="userEmail">
                            <Form.Label>Email</Form.Label>
                            <Form.Control
                                type="email"
                                placeholder="Enter email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </Form.Group>
                        <div className="d-grid">
                            <Button type="submit" variant="primary">Submit</Button>
                        </div>
                    </Form>
                </Card.Body>
            </Card>
        </Container>
    );
}

export default AddUser;