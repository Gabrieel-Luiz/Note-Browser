let anotacoes = JSON.parse(localStorage.getItem("anotacoes")) || [];

function mostrar(){

    const lista = document.getElementById("lista");
    const pesquisa = document
        .getElementById("pesquisa")
        .value
        .toLowerCase();

    lista.innerHTML="";

    const filtradas = anotacoes.filter(item =>
        item.titulo.toLowerCase().includes(pesquisa) ||
        item.descricao.toLowerCase().includes(pesquisa)
    );

    if(filtradas.length===0){
        lista.innerHTML="<p>Nenhuma anotação encontrada.</p>";
        return;
    }

    filtradas.forEach(item=>{

        lista.innerHTML += `
            <div class="card">

                <h3>${item.titulo}</h3>

                <p>${item.descricao}</p>

                <button
                    onclick="editar(${item.id})">
                    Editar
                </button>

                <button
                    class="excluir"
                    onclick="excluir(${item.id})">
                    Excluir
                </button>

            </div>
        `;

    });

}


function excluir(id){

    if(!confirm("Deseja realmente excluir esta anotação?")){
        return;
    }

    anotacoes = anotacoes.filter(item => item.id !== id);

    localStorage.setItem(
        "anotacoes",
        JSON.stringify(anotacoes)
    );

    mostrar();
}


function salvar(){

    const titulo = document.getElementById("titulo").value.trim();
    const descricao = document.getElementById("descricao").value.trim();

    if(titulo === ""){
        alert("Informe um título.");
        return;
    }

    const novaAnotacao = {
        id: Date.now(),
        titulo: titulo,
        descricao: descricao
    };

    anotacoes.unshift(novaAnotacao);

    localStorage.setItem(
        "anotacoes",
        JSON.stringify(anotacoes)
    );

    document.getElementById("titulo").value="";
    document.getElementById("descricao").value="";

    mostrar();
}

mostrar();


function editar(id){

    const item = anotacoes.find(a => a.id === id);

    const novoTitulo = prompt(
        "Editar título:",
        item.titulo
    );

    if(novoTitulo === null) return;

    const novaDescricao = prompt(
        "Editar descrição:",
        item.descricao
    );

    if(novaDescricao === null) return;

    item.titulo = novoTitulo.trim();
    item.descricao = novaDescricao.trim();

    localStorage.setItem(
        "anotacoes",
        JSON.stringify(anotacoes)
    );

    mostrar();

}


function pesquisa() {
    let texto = document
        .getElementById("pesquisa")
        .value
        .toLowerCase();

    let lista=document.getElementById("lista");

    lista.innerHTML="";

    // db é a conexão aberta com o IndexedDB
    let transacao=ImageBitmapRenderingContext.transaction(["dados"],"readonly");

    let tabela=transacao.objectStore("dados");

    let requisicao = tabela.openCursor();

    requisicao.onsuccess = function(event){
        let cursor = event.target.result;
        
        if(cursor){
            if(cursor.value.titulo.toLowerCase().includes(texto)){
                criarItem(cursor.value);
            }
            cursor.continue();
        }
    };

    requisicao.onerror = function(event) {
        console.error("Erro ao pesquisar: ", event.target.error);

    window.onload = function () {
    anotacoes = JSON.parse(localStorage.getItem("anotacoes")) || [];
    mostrar();
    };
    
    };
}