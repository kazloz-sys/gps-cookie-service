import express from "express";
import puppeteer from "puppeteer";

const app = express();

app.get("/cookies", async (req, res) => {
  try {
    const browser = await puppeteer.launch({
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });
    const page = await browser.newPage();

    await page.goto(
      "https://gpsproperty.cl/Propiedades/Todos_los_tipos/Venta_y_Arriendo/Todas_las_comunas",
      { waitUntil: "networkidle2", timeout: 60000 }
    );

    const cookies = await page.cookies();
    const cookieString = cookies.map(c => `${c.name}=${c.value}`).join("; ");

    await browser.close();
    res.json({ cookie: cookieString });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to get cookies" });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Cookie service running on port ${port}`));
