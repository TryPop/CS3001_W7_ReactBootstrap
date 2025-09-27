import { Container, Row, Col } from 'react-bootstrap';
import PostCard from './PostCard';

const Dashboard = () => {
  const posts = [
    {
      title: 'First Blog Post',
      description: 'This is a short description of the first blog post. It provides an overview of the topic.'
    },
    {
      title: 'Second Blog Post',
      description: 'This is a short description of the second blog post. Learn more about this interesting subject.'
    },
    {
      title: 'Third Blog Post',
      description: 'This is a short description of the third blog post. Discover new insights here.'
    },
    {
      title: 'Fourth Blog Post',
      description: 'This is a short description of the fourth blog post. Explore the details in this post.'
    }
  ];

  return (
    <Container className="mt-5">
      <Row>
        {posts.map((post, index) => (
          <Col key={index} md={6} lg={3} className="mb-4">
            <PostCard title={post.title} description={post.description} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Dashboard;