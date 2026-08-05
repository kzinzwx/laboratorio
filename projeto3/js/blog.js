window
  .fetch("http://127.0.0.1:5500/api/posts.json")
  .then((resposta) => resposta.json())
  .then((posts) => {
    posts.forEach((post)=>{
      document.getElementById('lista-posts').innerHTML +=`
          <div class="mb-5 mb-lg-0">
          <div
            style="background-image: url('./img/${post.imagem}')"
            class="capa"
          ></div>
          <h3 class="fs-3 fw-normal mb-1 mt-3">${post.titulo}</h3>
          <p class="mb-1">
          ${post.descricao}
          </p>
          <a href="${post.url}" class="text-warning"> Leia mais </a>
        </div>
      `;
    });
  });