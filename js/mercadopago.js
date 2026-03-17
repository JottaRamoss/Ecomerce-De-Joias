import express from "express";
import mercadopago from "mercadopago";

const router = express.Router();

mercadopago.configure({
access_token: "APP_USR-3647099357456006-030710-503f43eb56e67485e568fea558ab154f-3249985716"
});

router.post("/create-payment", async (req, res) => {

try {

const { items, total, payment_method } = req.body;

let paymentMethods = {};

// PIX
if (payment_method === "pix") {
paymentMethods = {
excluded_payment_types: [
{ id: "credit_card" },
{ id: "ticket" }
]
};
}

// CARTÃO
if (payment_method === "credit") {
paymentMethods = {
excluded_payment_types: [
{ id: "ticket" }
]
};
}

// BOLETO
if (payment_method === "boleto") {
paymentMethods = {
excluded_payment_types: [
{ id: "credit_card" }
]
};
}

const preference = {

items: [
{
title: "Pedido Salutiano Joias",
quantity: 1,
unit_price: Number(total)
}
],

payment_methods: paymentMethods,

back_urls: {
success: "http://127.0.0.1:5500/pedido-confirmado.html",
failure: "http://127.0.0.1:5500/erro.html"
},

auto_return: "approved"

};

const response = await mercadopago.preferences.create(preference);

res.json({
init_point: response.body.init_point
});

} catch (error) {

console.error("Erro Mercado Pago:", error);

res.status(500).json({
error: "Erro ao criar pagamento"
});

}

});

export default router;