const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

let posts = [];

// Routes
app.get('/', (req, res) => {
    res.render('index', { posts: posts });
});

app.get('/compose', (req, res) => {
    res.render('compose');
});

app.post('/compose', (req, res) => {
    const post = {
        id: Date.now().toString(),
        title: req.body.title,
        content: req.body.content,
        date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
        excerpt: req.body.content.substring(0, 150) + '...'
    };
    posts.unshift(post);
    res.redirect('/');
});

app.get('/post/:id', (req, res) => {
    const post = posts.find(p => p.id === req.params.id);
    res.render('post', { post: post });
});

app.get('/edit/:id', (req, res) => {
    const post = posts.find(p => p.id === req.params.id);
    res.render('edit', { post: post });
});

app.post('/edit/:id', (req, res) => {
    const index = posts.findIndex(p => p.id === req.params.id);
    posts[index] = {
        ...posts[index],
        title: req.body.title,
        content: req.body.content,
        excerpt: req.body.content.substring(0, 150) + '...'
    };
    res.redirect('/');
});

app.post('/delete/:id', (req, res) => {
    posts = posts.filter(p => p.id !== req.params.id);
    res.redirect('/');
});

app.listen(PORT, () => {
    console.log(`BEON ∞ Blog running on http://localhost:${PORT}`);
});