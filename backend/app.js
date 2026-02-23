const express = require("express");
const app = express();
require("dotenv").config();

const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
const bodyParser = require("body-parser");
const cors = require("cors");

const fs = require("fs");
const path = require("path");
const puppeteer = require("puppeteer");

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cors());

/* =======================
   STRIPE PAYMENT INTENT
======================= */
app.post("/stripe/charge", async (req, res) => {
  const { service, amount } = req.body;
  console.log("Création PaymentIntent:", req.body);

  try {
    const payment = await stripe.paymentIntents.create({
      amount,
      currency: "eur",
      description: `Paiement pour ${service}`,
      payment_method_types: ["card"],
    });

    res.json({
      success: true,
      payment, // contient client_secret
    });
  } catch (error) {
    console.error("Stripe error:", error);
    res.status(500).json({ error: error.message });
  }
});

/* =======================
   PDF FACTURE
======================= */
app.post("/send-invoice", async (req, res) => {
  try {
    const { name, email, service, amount } = req.body;
    console.log("Génération facture demandée:", req.body);

    const templatePath = path.join(__dirname, "templates", "invoice.html");
    let html = fs.readFileSync(templatePath, "utf8");

    html = html
      .replace(/{{name}}/g, name)
      .replace(/{{email}}/g, email)
      .replace(/{{service}}/g, service)
      .replace(/{{amount}}/g, amount)
      .replace(/{{date}}/g, new Date().toLocaleDateString());

    const browser = await puppeteer.launch({
      headless: "new",
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

    const page = await browser.newPage();

    await page.setContent(html, {
      waitUntil: "domcontentloaded",
    });

    const pdfBuffer = await page.pdf({
      format: "A4",
      printBackground: true,
    });

    await browser.close();

    res.set({
      "Content-Type": "application/pdf",
      "Content-Disposition": "inline; filename=facture_maprime.pdf",
      "Content-Length": pdfBuffer.length,
    });

    res.send(pdfBuffer);
  } catch (error) {
    console.error("PDF ERROR:", error);
    res.status(500).json({ message: "Erreur génération PDF" });
  }
});

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT} 🚀`);
});
