<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">

    <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0"
    >

    <title>Rifa do iPhone 13</title>

    <link rel="stylesheet" href="style.css">
</head>

<body>

    <header class="cabecalho">
        <div class="container">
            <span class="logo">SORTEIO</span>
            <span class="valor-topo">R$ 10 por número</span>
        </div>
    </header>

    <main class="container">

        <section class="premio">

            <div class="imagem-premio">
                <img
                    src="https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=900&q=80"
                    alt="iPhone 13"
                >
            </div>

            <div class="informacoes-premio">

                <span class="destaque">RIFA ESPECIAL</span>

                <h1>iPhone 13 seminovo ou R$ 2.000</h1>

                <p>
                    Escolha seus números e participe do sorteio.
                    Cada número custa apenas R$ 10.
                </p>

                <div class="informacoes-rapidas">

                    <div>
                        <strong>500</strong>
                        <span>Números</span>
                    </div>

                    <div>
                        <strong>R$ 10</strong>
                        <span>Por número</span>
                    </div>

                    <div>
                        <strong id="numeros-restantes">500</strong>
                        <span>Disponíveis</span>
                    </div>

                </div>

            </div>

        </section>

        <section class="area-compra">

            <div class="titulo-secao">
                <div>
                    <span class="etapa">ETAPA 1</span>
                    <h2>Escolha seus números</h2>
                </div>

                <button id="botao-aleatorio" class="botao-secundario">
                    🎲 Escolher aleatório
                </button>
            </div>

            <div class="quantidade-aleatoria">
                <label for="quantidade">Quantidade de números:</label>

                <select id="quantidade">
                    <option value="1">1 número</option>
                    <option value="2">2 números</option>
                    <option value="3">3 números</option>
                    <option value="5">5 números</option>
                    <option value="10">10 números</option>
                </select>
            </div>

            <div class="legenda">
                <span>
                    <i class="disponivel"></i>
                    Disponível
                </span>

                <span>
                    <i class="selecionado"></i>
                    Selecionado
                </span>

                <span>
                    <i class="vendido"></i>
                    Vendido
                </span>
            </div>

            <div id="grade-numeros" class="grade-numeros"></div>

        </section>

        <section class="dados-comprador">

            <span class="etapa">ETAPA 2</span>
            <h2>Seus dados</h2>

            <div class="campos">

                <div class="campo">
                    <label for="nome">Nome completo</label>

                    <input
                        type="text"
                        id="nome"
                        placeholder="Digite seu nome"
                    >
                </div>

                <div class="campo">
                    <label for="celular">Número de celular</label>

                    <input
                        type="tel"
                        id="celular"
                        placeholder="(81) 99999-9999"
                    >
                </div>

            </div>

        </section>

        <section class="resumo">

            <div>
                <span>Números selecionados</span>
                <strong id="lista-selecionados">Nenhum número</strong>
            </div>

            <div>
                <span>Quantidade</span>
                <strong id="total-numeros">0</strong>
            </div>

            <div>
                <span>Total</span>
                <strong id="valor-total">R$ 0,00</strong>
            </div>

            <button id="finalizar-compra" class="botao-finalizar">
                Finalizar pelo WhatsApp
            </button>

        </section>

    </main>

    <footer>
        <p>Rifa do iPhone 13 — Boa sorte!</p>
    </footer>

    <script src="script.js"></script>

</body>
</html>