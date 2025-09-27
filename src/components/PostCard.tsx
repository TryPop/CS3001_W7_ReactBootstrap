import { Card, Button } from 'react-bootstrap';

interface PostCardProps {
  title: string;
  description: string;
}

const PostCard: React.FC<PostCardProps> = ({ title, description }) => {
  return (
    <Card style={{ backgroundColor: '#4299e1', color: 'white' }}>
      <Card.Body>
        <Card.Title>{title}</Card.Title>
        <Card.Text>{description}</Card.Text>
        <Button variant="outline-light">Read More</Button>
      </Card.Body>
    </Card>
  );
};

export default PostCard;