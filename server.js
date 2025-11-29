const express = require('express');
const path = require('path');
const app = express();

// Middleware
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('public'));

// In-memory blog posts storage
let posts = [
  {
    id: 1,
    title: 'Welcome to Blogging Blogger',
    content: 'This is my first blog post. I\'m excited to share my thoughts and experiences with you!',
    author: 'Kaustubh',
    date: new Date('2025-11-01')
  },
  {
    id: 2,
    title: 'Getting Started with Node.js',
    content: 'Node.js is a powerful JavaScript runtime built on Chrome\'s V8 engine. It allows developers to build scalable network applications.',
    author: 'Kaustubh',
    date: new Date('2025-10-20')
  }
];

// Routes
app.get('/', (req, res) => {
  res.render('index', { posts: posts.sort((a, b) => b.date - a.date) });
});

app.get('/post/:id', (req, res) => {
  const post = posts.find(p => p.id === parseInt(req.params.id));
  if (!post) {
    return res.status(404).render('404');
  }
  res.render('post', { post });
});

app.get('/admin', (req, res) => {
  res.render('admin');
});

app.post('/admin/create', (req, res) => {
  const { title, content, author } = req.body;
  const newPost = {
    id: posts.length > 0 ? Math.max(...posts.map(p => p.id)) + 1 : 1,
    title,
    content,
    author: author || 'Anonymous',
    date: new Date()
  };
  posts.push(newPost);
  res.redirect('/');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});