document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // CADASTRO DE USUÁRIO
    // =========================
    const cadastroForm = document.getElementById("cadastroForm");
  
    if (cadastroForm) {
  
      cadastroForm.addEventListener("submit", (e) => {
        e.preventDefault();
  
        const senha = cadastroForm.elements["senha"].value;
        const confirmar = cadastroForm.elements["confirmarSenha"].value;
  
        if (senha !== confirmar) {
          alert("Senhas não conferem!");
          return;
        }
  
        const usuario = {
          nome: cadastroForm.elements["nome"].value,
          email: cadastroForm.elements["email"].value,
          telefone: cadastroForm.elements["telefone"].value,
          senha: senha
        };
  
        localStorage.setItem("usuarioFarmapet", JSON.stringify(usuario));
  
        alert("Cadastro realizado com sucesso!");
  
        // 🔥 VOLTA A FUNCIONAR O REDIRECIONAMENTO
        window.location.href = "login.html";
      });
  
    }
  
  
  
    // =========================
    // LOGIN
    // =========================
    const loginForm = document.getElementById("loginForm");
  
    if (loginForm) {
  
      loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
  
        const email = loginForm.elements["email"].value.trim();
        const senha = loginForm.elements["senha"].value;
  
        const dados = localStorage.getItem("usuarioFarmapet");
  
        if (!dados) {
          alert("Nenhum usuário cadastrado!");
          return;
        }
  
        const usuario = JSON.parse(dados);
  
        if (email === usuario.email && senha === usuario.senha) {
          localStorage.setItem("logado", "true");
  
          window.location.href = "dashboard.html";
        } else {
          alert("E-mail ou senha inválidos!");
        }
  
      });
  
    }
  
  
  
    // =========================
    // PROTEÇÃO DASHBOARD
    // =========================
    if (window.location.pathname.includes("dashboard")) {
  
      if (localStorage.getItem("logado") !== "true") {
        window.location.href = "login.html";
      }
  
    }
  
  
  
    // =========================
    // MEDICAMENTOS
    // =========================
    const medForm = document.getElementById("medForm");
  
    if (medForm) {
  
      medForm.addEventListener("submit", (e) => {
        e.preventDefault();
  
        let lista = JSON.parse(localStorage.getItem("medicamentos")) || [];
  
        lista.push({
          nome: medForm.elements["nome"].value,
          animal: medForm.elements["animal"].value,
          quantidade: medForm.elements["quantidade"].value,
          validade: medForm.elements["validade"].value,
          descricao: medForm.elements["descricao"].value
        });
  
        localStorage.setItem("medicamentos", JSON.stringify(lista));
  
        medForm.reset();
  
        renderMedicamentos();
      });
  
    }
  
  
  
    // =========================
    // RENDER MEDICAMENTOS
    // =========================
    function renderMedicamentos() {
  
      const listaDiv = document.getElementById("lista");
      if (!listaDiv) return;
  
      const lista = JSON.parse(localStorage.getItem("medicamentos")) || [];
  
      listaDiv.innerHTML = "";
  
      lista.forEach(m => {
  
        listaDiv.innerHTML += `
          <div class="card-med">
            <h3>${m.nome}</h3>
            <p>${m.animal}</p>
            <p>${m.quantidade}</p>
            <p>${m.validade}</p>
          </div>
        `;
  
      });
  
    }
  
    renderMedicamentos();
  
  });