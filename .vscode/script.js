// produtos
const produtos = [
    {
      id: 1,
      nome: "Mary Jane Rosa",
      preco: 280.99,
      imagem: "img/maryjanerosa.jpg",
      descricao: "Mary Jane com salto tamanho médio de cor rosa claro, super confortável."
    },
    {
      id: 2,
      nome: "Colar - Morango",
      preco: 39.99,
      imagem: "img/colarmorango.jpg",
      descricao: "Colar de morango longo dourado."
    },
    {
      id: 3,
      nome: "Presilha de Maçã",
      preco: 3.99,
      imagem: "img/estrela.jpg",
      descricao: "Dois pares de presilhas vermelhas com estrela e maçã."
    },
    {
      id: 4,
      nome: "Vestido Vintage Romântico",
      preco: 129.99,
      imagem: "img/vestido1.jpg",
      descricao: "Vestido super elegante e vintage."
    },
    {
      id: 5,
      nome: "",
      preco: "",
      imagem: "img/vestido2.jpg",
      descricao: ""
    },
    {
      id: 6,
      nome: "",
      preco: "",
      imagem: "",
      descricao: ""
    },
    {
      id: 7,
      nome: "",
      preco: "",
      imagem: "",
      descricao: ""
    },
    {
      id: 8,
      nome: "",
      preco: "",
      imagem: "",
      descricao: ""
    }
  ];
  
  // Array do carrinho de compras
  let carrinho = [];
  
  // Elementos do DOM
  const listaProdutos = document.getElementById("listaProdutos");
  const itensCarrinho = document.getElementById("itensCarrinho");
  const totalEl = document.getElementById("total");
  
  // Função para formatar preço em reais
  function formatarPreco(preco) {
    if (!preco) return "0,00";
    return Number(preco).toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  }
  
  // Função para renderizar produtos na página
  function renderizarProdutos() { //o renderizar organiza os produtos
    listaProdutos.innerHTML = ""; // Limpa o conteúdo de listaProdutos
  
    produtos.forEach((produto, index) => { //pega o produto e para cada item ele faz uma ação, é como se criasse um html para cada produto
      // Criação do HTML para cada produto
      const imagemSrc = produto.imagem ? produto.imagem : "img/imagem-padrao.jpg";
      const nome = produto.nome || "Produto";
      const preco = produto.preco ? formatarPreco(produto.preco) : "--";
      const descricao = produto.descricao || "Sem descrição disponível.";
  
      const produtoHTML = `
        <div class="col-lg-6 col-md-12 mb-4">
          <div class="card produto-card" style="animation-delay: ${index * 0.1}s;"> //pega lá no index e deixa em loop
            <div class="card-img-top img-container">
              <img src="${imagemSrc}" alt="${nome}" class="img-produto">
            </div>
            <div class="card-body">
              <h5 class="card-title">${nome}</h5>
              <button class="btn btn-outline-secondary btn-descricao mb-2" type="button" onclick="toggleDescricao(${produto.id})">
                Descrição
              </button>
              <p class="card-text text-muted descricao-produto" id="desc-${produto.id}" style="display:none;">${descricao}</p>
              <p class="card-text">
                <strong>R$ ${preco}</strong>
              </p>
              <button class="btn btn-primary w-100" onclick="adicionarCarrinho(${produto.id})">
                <i class="bi bi-cart-plus me-2"></i>
                Adicionar ao Carrinho
              </button>
            </div>
          </div>
        </div>
      `; // tudo que está em azul está sendo colocado no index pelo array no javascript
  
      listaProdutos.innerHTML += produtoHTML; // Adiciona o HTML do produto ao DOM
    });
  }
  
  // Função para mostrar/ocultar descrição
  function toggleDescricao(id) {
    const desc = document.getElementById(`desc-${id}`);
    if (desc) {
      desc.style.display = desc.style.display === "none" ? "block" : "none";
    }
  }
  
  // Função para adicionar produto ao carrinho
  function adicionarCarrinho(id) {
    const produto = produtos.find(p => p.id === id); // procura um produto dentro do array - ele vai retornar um produto com id
    if (produto && produto.preco) { // igual ao id passado para a função feita para colocar no carrinho
      carrinho.push(produto);// ele puxa o id e joga para o carrinho
      renderizarCarrinho();
  
      // Feedback visual
      mostrarNotificacao(`${produto.nome} adicionado ao carrinho!`, 'success');
    }
  }
  
  // Função para renderizar itens do carrinho
  function renderizarCarrinho() {
    itensCarrinho.innerHTML = "";
    let total = 0;//muda o total no html para aparecer para o usuário
  
    if (carrinho.length === 0) { // se o carrinho é igual a 0 mostre "carrinho vazio"
      itensCarrinho.innerHTML = `
        <li class="list-group-item text-center text-muted">
          <i class="bi bi-cart-x me-2"></i>
          Carrinho vazio
        </li>
      `;
    } else {
      carrinho.forEach((item, index) => {
        total += Number(item.preco);// += é para não apagar as linhas anteriores
        const itemHTML = `
          <li class="list-group-item d-flex justify-content-between align-items-center">
            <div>
              <strong>${item.nome}</strong>
              <br>
              <small class="text-muted">R$ ${formatarPreco(item.preco)}</small>
            </div>
            <button class="btn btn-danger btn-sm" onclick="removerItem(${index})" title="Remover item">
              <i class="bi bi-trash"></i>
            </button>
          </li>
        `;
        itensCarrinho.innerHTML += itemHTML;
      });
    }
  
    totalEl.textContent = formatarPreco(total);
  }
  
  // Função para remover item do carrinho
  function removerItem(index) {
    const itemRemovido = carrinho[index];
    carrinho.splice(index, 1); //apaga um de cada vez, se tivesse o numero 2, ele apagaria dois de uma vez
    renderizarCarrinho();
  
    // Feedback visual
    mostrarNotificacao(`${itemRemovido.nome} removido do carrinho!`, 'warning');
  } //aparece a seguinto mensagem quando o item é apagado
  
  // Função para finalizar compra
  function finalizarCompra() {
    if (carrinho.length === 0) {//length retorna um número de elementos que tem no array - 
      mostrarNotificacao("Seu carrinho está vazio! Adicione alguns produtos antes de finalizar.", 'danger');
      return;
    }//se o carrinho estiver vazio vai mostrar a notificação para o usuário
  
    const total = carrinho.reduce((sum, item) => sum + Number(item.preco), 0);
    const itens = carrinho.length; // variavel para somar e subtrair o preço toda vez que o ma ação n carrinho é feita
  
    // Simulação de processamento
    const botaoFinalizar = document.querySelector('.btn-success');//seleciona e retorna html de um seletor especifico
    const textoOriginal = botaoFinalizar.innerHTML;
  
    botaoFinalizar.innerHTML = '<i class="bi bi-hourglass-split me-2"></i>Processando...';
    botaoFinalizar.disabled = true;
  
    setTimeout(() => {
      mostrarNotificacao(`Compra realizada com sucesso! ${itens} ${itens === 1 ? 'item' : 'itens'} no valor total de R$ ${formatarPreco(total)}. Obrigado pela preferência!`, 'success');
      // Limpar carrinho
      carrinho = [];
      renderizarCarrinho();
  
      // Restaurar botão
      botaoFinalizar.innerHTML = textoOriginal;
      botaoFinalizar.disabled = false;
    }, 2000); // tempo do botão voltar para o texto original
  }
  
  // Função para mostrar notificações
  function mostrarNotificacao(mensagem, tipo) {
    const notificacao = document.createElement('div');
    notificacao.classList.add('alert', `alert-${tipo}`);
    notificacao.textContent = mensagem;
    notificacao.style.position = "fixed";
    notificacao.style.top = "20px";
    notificacao.style.right = "20px";
    notificacao.style.zIndex = "9999";
    document.body.appendChild(notificacao);
  
    setTimeout(() => {
      notificacao.remove();
    }, 3000); //tempo da notificação
  }
  
  // Inicializar a renderização dos produtos
  renderizarProdutos();