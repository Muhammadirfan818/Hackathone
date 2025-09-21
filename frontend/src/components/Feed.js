import { useEffect, useState } from 'react';
import API from '../lib/api';

export default function Feed() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    API.get('/posts')
      .then(response => {
        console.log('Response:', response.data);
        setPosts(response.data);
      })
      .catch(error => {
        console.log('Error details:', error.response?.data);
      });
  }, []);

  // ...rest of your component code
}