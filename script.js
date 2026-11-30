
const formulario = document.getElementById("form-pedido");
const erro = document.getElementById("erro");
const resultado = document.getElementById("resultado");

function converterPreco(preco) {
    preco = preco.replace("R$", "").trim();
    preco = preco.replace(".", "").replace(",", ".");
    return Number(preco);
}

function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}


function calcularData() {
    const hoje = new Date();
    const vencimento = new Date();

    vencimento.setDate(hoje.getDate() + 30);

    return {
        emissao: hoje.toLocaleDateString("pt-BR"),
        vencimento: vencimento.toLocaleDateString("pt-BR")
    };
}

formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();

    erro.textContent = "";
    resultado.innerHTML = "";

    const cliente = document.getElementById("cliente").value.trim();
    const cpf = document.getElementById("cpf").value.trim();
    const produto = document.getElementById("produto").value.trim();
    const precoDigitado = document.getElementById("preco").value.trim();
    const quantidade = Number(document.getElementById("quantidade").value);

    if (cliente === "" || cpf === "" || produto === "" || precoDigitado === "" || document.getElementById("quantidade").value === "") {
        erro.textContent = "Por favor, preencha todos os campos.";
        return;
    }

    if (!/^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(cpf)) {
        erro.textContent = "Digite um CPF válido.";
        return;
    }


    if (!Number.isInteger(quantidade) || quantidade <= 0) {
        erro.textContent = "Digite uma quantidade maior que zero.";
        return;
    }

    const preco = converterPreco(precoDigitado);

    if (!Number.isFinite(preco) || preco <= 0) {
        erro.textContent = "Digite um preço válido.";
        return;
    }

    const subtotal = preco * quantidade;

    let desconto = 0;

    if (quantidade >= 10) {
        desconto = subtotal * 0.10;
    }

    let frete = 15;

    if (subtotal - desconto >= 200) {
        frete = 0;
    }

    const total = subtotal - desconto + frete;
    const datas = calcularData();


    resultado.innerHTML = `
        <div class="nota-pedido">
            <h2>Resumo da Venda</h2>

            <p><strong>Cliente:</strong> ${cliente.toUpperCase()}</p>
            <p><strong>CPF:</strong> ${cpf}</p>
            <p><strong>Produto:</strong> ${produto}</p>
            <p><strong>Quantidade:</strong> ${quantidade}</p>

            <hr>

            <p><strong>Preço unitário:</strong> ${formatarPreco(preco)}</p>
            <p><strong>Subtotal:</strong> ${formatarPreco(subtotal)}</p>
            <p><strong>Desconto:</strong> ${formatarPreco(desconto)}</p>
            <p><strong>Frete:</strong> ${frete === 0 ? "Grátis" : formatarPreco(frete)}</p>

            <hr>

            <p><strong>Data de emissão:</strong> ${datas.emissao}</p>
            <p><strong>Vencimento do boleto:</strong> ${datas.vencimento}</p>

            <p class="destaque-total">
                Total a pagar: ${formatarPreco(total)}
            </p>
        </div>
    `;
});
