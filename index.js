import express from "express";
import fetch from "node-fetch";

const app = express();
const PORT = process.env.PORT || 10000;

// 🏠 Ruta base
app.get("/", (req, res) => {
  res.send("✅ GPS Cookie & Listing Service is running!");
});

// 🍪 Ruta para obtener cookie de sesión
app.get("/cookies", async (req, res) => {
  try {
    const response = await fetch(
      "https://gpsproperty.cl/recursos/publico.ashx?acci=listadoPropiedades&oper=0&tpro=0&regi=0&comu=0&orde=3&pag1=1&tip=0&_esp=&busqueda=",
      {
        method: "GET",
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36",
          Accept:
            "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
          "Accept-Language": "es-CL,es;q=0.9,en;q=0.8",
          Referer:
            "https://gpsproperty.cl/Propiedades/Todos_los_tipos/Venta_y_Arriendo/Todas_las_comunas",
          Origin: "https://gpsproperty.cl",
        },
      }
    );

    const cookies = response.headers.raw()["set-cookie"];
    if (!cookies || cookies.length === 0) {
      throw new Error("No cookies received");
    }

    const cookieHeader = cookies[0].split(";")[0]; // solo la cookie ASP.NET_SessionId
    res.json({ cookie: cookieHeader });
  } catch (err) {
    console.error("❌ Error fetching cookies:", err);
    res.status(500).json({ error: "Failed to get cookies" });
  }
});

// 🏘️ Ruta para obtener listados de propiedades
app.get("/listings", async (req, res) => {
  try {
    const page = req.query.page || 1;
    const cookie = req.query.cookie;

    if (!cookie) {
      return res.status(400).json({ error: "Missing cookie" });
    }

    const url = `https://gpsproperty.cl/recursos/publico.ashx
