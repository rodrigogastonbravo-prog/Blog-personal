const posts = [
  {
    title: 'Mi primer día usando GitHub',
    category: 'Tecnología',
    content: 'Aprendí para qué sirve versionar proyectos y trabajar en equipo.',
    date: '2026-02-01'
  },
  {
    title: 'Cómo me preparé para una exposición oral',
    category: 'Escuela',
    content: 'Practiqué en voz alta, hice tarjetas y controlé los nervios respirando.',
    date: '2026-01-28'
  }
];

const postsContainer = document.getElementById('posts');
const postForm = document.getElementById('postForm');

function renderPosts() {
  postsContainer.innerHTML = posts
    .map(
      (post) => `
      <article class="post">
        <div class="post-meta">${post.category} · ${new Date(post.date).toLocaleDateString('es-AR')}</div>
        <h3>${post.title}</h3>
        <p>${post.content}</p>
      </article>
    `
    )
    .join('');
}

postForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const title = document.getElementById('title').value.trim();
  const category = document.getElementById('category').value;
  const content = document.getElementById('content').value.trim();

  posts.unshift({
    title,
    category,
    content,
    date: new Date().toISOString()
  });

  postForm.reset();
  renderPosts();
});

renderPosts();
