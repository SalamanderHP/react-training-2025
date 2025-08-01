import axios from 'axios';
import { useEffect, useMemo, useState } from 'react';
import ENDPOINT from '../consts/endpoint';

const postData = [
  {
    id: 1,
    name: 'Learning React',
    description: 'React is a JavaScript library for building user interfaces.',
    createdAt: '2025-07-30',
  },
  {
    id: 2,
    name: 'Understanding Hooks',
    description: 'Hooks let you use state and other features in functional components.',
    createdAt: '2025-07-28',
  },
  {
    id: 3,
    name: 'Component Lifecycle',
    description: 'Each React component goes through a lifecycle from mount to unmount.',
    createdAt: '2025-07-25',
  },
];

function PostList() {
  const [posts, setPosts] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddPost = (e) => {
    e.preventDefault();

    const newPost = {
      id: Date.now(),
      name: formData.name,
      description: formData.description,
      createdAt: new Date().toISOString(),
    };

    setPosts([newPost, ...posts]);
    setFormData({ name: '', description: '' });
  };


  const total = useMemo(() => {
    return posts.length;
  }, [posts]);

  const getPosts = async () => {
    let response = await axios(`${ENDPOINT}/posts`);
    setPosts(response.data);
  }

  const handleDelete = (id) => {
    const updatedPosts = posts.filter(post => post.id !== id);
    setPosts(updatedPosts);
  }

  useEffect(() => {
    getPosts();
  }, []);

  return (
    <div className="post-list">
      <form className="post-form" onSubmit={handleAddPost}>
        <h2>Create New Post</h2>
        <input
          type="text"
          name="name"
          placeholder="Post Title"
          value={formData.name}
          onChange={handleInputChange}
          required
        />
        <textarea
          name="description"
          placeholder="Post Description"
          value={formData.description}
          onChange={handleInputChange}
          required
        />
        <button type="submit">Add Post</button>
      </form>
      {posts.map(post => (
        <div className="post-card" key={post.id}>
          <h2 className="post-name">{post.name}</h2>
          <p className="post-date">{new Date(post.createdAt).toLocaleDateString()}</p>
          <p className="post-description">{post.description}</p>
          <button
            className="delete-button" onClick={() => {handleDelete(post.id)}}>
            Delete
          </button>
        </div>
      ))}
      <div className='post-total'>Total: {total}</div>
    </div>
  );
}

export default PostList;
