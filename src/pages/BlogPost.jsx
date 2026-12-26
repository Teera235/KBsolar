import React from 'react';
import { useParams } from 'react-router-dom';
import { guides } from '../data/guides';
import Guide from '../components/Guide';
import BlogDetail from '../components/BlogDetail';

/** /blog/<slug>: an article from data/guides.js, or an older post. */
const BlogPost = () => {
  const { slug } = useParams();
  const guide = guides.find((g) => g.slug === slug);
  return guide ? <Guide guide={guide} /> : <BlogDetail />;
};

export default BlogPost;
