// ===== REGISTRO =====
window.criarConta = function () {
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value.trim();
    const msg = document.getElementById("msg");

    if (!email || !senha) {
        msg.style.color = "red";
        msg.innerText = "Preencha todos os campos.";
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        msg.style.color = "red";
        msg.innerText = "Email inválido.";
        return;
    }

    if (senha.length < 6) {
        msg.style.color = "red";
        msg.innerText = "A senha deve ter no mínimo 6 caracteres.";
        return;
    }

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    const usuarioExistente = usuarios.find(u => u.email === email);

    if (usuarioExistente) {
        msg.style.color = "red";
        msg.innerText = "Este email já está cadastrado.";
        return;
    }

    usuarios.push({ email, senha });
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    msg.style.color = "green";
    msg.innerText = "Conta criada com sucesso!";

    setTimeout(() => {
        window.location.href = "login.html";
    }, 1500);
};


// ===== LOGIN =====
window.login = function () {
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value.trim();
    const msg = document.getElementById("msg");

    if (!email || !senha) {
        msg.style.color = "red";
        msg.innerText = "Preencha todos os campos.";
        return;
    }

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    const usuario = usuarios.find(u => u.email === email);

    if (!usuario) {
        msg.style.color = "red";
        msg.innerText = "Email não encontrado.";
        return;
    }

    if (usuario.senha !== senha) {
        msg.style.color = "red";
        msg.innerText = "Senha incorreta.";
        return;
    }

    msg.style.color = "green";
    msg.innerText = "Login realizado com sucesso!";

    localStorage.setItem("usuarioLogado", email);

    setTimeout(() => {
        window.location.href = "index.html";
    }, 1500);
};