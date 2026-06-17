import React, { useState } from 'react';
import { Container, Row, Form } from 'react-bootstrap';
import SingleBook from './SingleBook';

const AllTheBooks = ({ books }) => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <Container>
      <Form.Group className="mb-4">
        <Form.Label className="h4">Cerca un libro</Form.Label>
        <Form.Control
          type="text"
          placeholder="Scrivi il titolo del libro..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </Form.Group>

      <Row>
        {books
          .filter((book) =>
            book.title.toLowerCase().includes(searchQuery.toLowerCase())
          )
          .map((book) => (
            <SingleBook key={book.asin} book={book} />
          ))}
      </Row>
    </Container>
  );
};

export default AllTheBooks; // Ora questo nome esiste!