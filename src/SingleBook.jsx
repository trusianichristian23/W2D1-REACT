import React, { useState } from 'react';
import { Card, Col } from 'react-bootstrap';

const SingleBook = ({ book }) => {
  // Stato per gestire se il libro è selezionato o meno
  const [selected, setSelected] = useState(false);

  return (
    <Col xs={12} sm={6} md={4} lg={3} className="mb-4">
      <Card
        onClick={() => setSelected(!selected)} // Cambia lo stato al click
        // Se selected è true, aggiunge un bordo rosso (classe CSS di Bootstrap)
        style={{ border: selected ? '3px solid red' : 'none' }}
        className="h-100 shadow-sm"
      >
        <Card.Img variant="top" src={book.img} alt={book.title} />
        <Card.Body>
          <Card.Title className="text-truncate">{book.title}</Card.Title>
          <Card.Text className="fw-bold">€{book.price}</Card.Text>
        </Card.Body>
      </Card>
    </Col>
  );
};

export default SingleBook;