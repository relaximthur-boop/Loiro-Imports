const express = require("express");
const cors = require("cors");
const { MercadoPagoConfig, Preference } = require("mercadopago");

const app = express();
app.use(cors());
app.use(express.json());

const client = new MercadoPagoConfig({
  accessToken: "TEST-3481958133647925-030118-8cfe0febdb2402f01977afef14dc0a86-1279010665"
});

const cupons = {
  "LOIRO10": { tipo: "percentual", valor: 10 },
};

app.post("/create_preference", async (req, res) => {
  try {

    const { cart, cliente, codigoCupom } = req.body;

    if (!cart || cart.length === 0) {
      return res.status(400).json({ error: "Carrinho vazio" });
    }

    /* 💰 CALCULAR TOTAL */
    let totalOriginal = 0;

    cart.forEach(item => {
      const precoNumero = parseFloat(item.price);
      if (!isNaN(precoNumero)) {
        totalOriginal += precoNumero * Number(item.quantity);
      }
    });

    console.log("Total original:", totalOriginal);

    /* 🎟 CUPOM */
    let desconto = 0;
    let totalFinal = totalOriginal;

    if (codigoCupom && cupons[codigoCupom]) {
      const cupom = cupons[codigoCupom];

      if (cupom.tipo === "percentual") {
        desconto = totalOriginal * (cupom.valor / 100);
      }

      totalFinal = totalOriginal - desconto;

      if (totalFinal < 1) totalFinal = 1;
    }

    console.log("Desconto:", desconto);
    console.log("Total final:", totalFinal);

    const preference = new Preference(client);

    const response = await preference.create({
      body: {
        items: [
          {
            title: "Compra Loja Loiro Imports",
            quantity: 1,
            unit_price: Number(totalFinal.toFixed(2)),
            currency_id: "BRL"
          }
        ],

        payer: {
          name: cliente.nome
        },

        // 🔥 TESTE COM HTTPS REAL
        back_urls: {
          success: "https://google.com",
          failure: "https://google.com",
          pending: "https://google.com"
        },

        shipments: {
          mode: "not_specified"
        }
      }
    });

    res.json({ init_point: response.init_point });

  } catch (error) {

    console.error("ERRO MERCADO PAGO:", error);

    res.status(500).json({
      error: error.message
    });
  }
});

app.listen(3000, () => {
  console.log("🚀 Servidor novo rodando ");
});