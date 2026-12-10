// ─── CONFIGURAÇÃO DA MARCA (white label) ───────────────────────────────────
// Tudo o que identifica o estabelecimento fica aqui. Para usar o cardápio em
// outro cliente, troque só este arquivo e as imagens em assets/images/.
// Os dados abaixo são fictícios (demonstração).
const BRAND = {
    name: "Espetaria Modelo",
    slogan: "Espetos na brasa, pedido direto no WhatsApp.",
    logo: "assets/images/logo.svg",

    // Número que recebe os pedidos: só dígitos, com DDI e DDD (ex.: "5584999999999").
    // Vazio = o WhatsApp abre e o cliente escolhe o contato (modo demonstração).
    whatsapp: "",

    address: "Rua Exemplo, 123 · Centro",
    instagram: "", // usuário sem @; vazio esconde o link

    minOrderText: "Pedido Mínimo: R$ 10,00",
    hoursText: ["Qua à Sex: 17:00 às 00:00", "Sáb e Dom: 12:00 às 00:00"],

    // Horário usado para abrir/fechar a loja (0 = domingo ... 6 = sábado)
    timeZone: "America/Fortaleza",
    schedule: [
        { days: [3, 4, 5], fromHour: 17 },
        { days: [6, 0], fromHour: 12 },
    ],

    // Frete por bairro (comparação sem diferenciar maiúsculas)
    freight: {
        city: "Natal",
        outsideCity: 15.0,
        default: 8.0,
        zones: [
            { neighborhoods: ["centro"], price: 0 },
            { neighborhoods: ["cidade alta", "ribeira"], price: 5.0 },
        ],
    },

    // Prefixo das chaves salvas no navegador (localStorage)
    storagePrefix: "cardapio",
};
