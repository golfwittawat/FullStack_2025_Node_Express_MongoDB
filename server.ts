const express = require("express");
const bodyParser = require("body-parser");
const dotenv = require("dotenv");
const { PrismaClient } = require("@prisma/client");

dotenv.config();

const app = express();
const port = 3000;

// ✅ ปิด interactiveTransactions เพื่อหลีกเลี่ยง error MongoDB “Transactions are not supported”
const prisma = new PrismaClient({
  datasources: { db: { url: process.env.DATABASE_URL } },
  transactionOptions: {
    maxWait: 5000,
    timeout: 10000,
  },
  errorFormat: "pretty",
  log: ["query", "info", "warn", "error"],
});

// ✅ middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ✅ ตรวจสอบการเชื่อมต่อฐานข้อมูล
app.get("/check-db-connection", async (req, res) => {
  try {
    await prisma.$connect();
    res.send({ message: "✅ Connected to the database" });
  } catch (error) {
    res.status(500).send({ error: "❌ Cannot connect to database", detail: error.message });
  }
});


// ✅ เพิ่ม Customer
app.post("/customer/create", async (req, res) => {
  try {
    const { name, email, phone, credit } = req.body;
    if (!name || !email || !phone)
      return res.status(400).json({ error: "Missing name, email or phone" });

    const customer = await prisma.customer.create({
      data: { name, email, phone, credit },
    });
    res.json(customer);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// ✅ แสดงรายการ Customer ทั้งหมด
app.get("/customer/list", async (req, res) => {
  try {
    const customers = await prisma.customer.findMany();
    res.json(customers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// ✅ ดูรายละเอียดลูกค้าตาม id
app.get("/customer/detail/:id", async (req, res) => {
  try {
    const customer = await prisma.customer.findUnique({
      where: { id: req.params.id },
    });
    res.json(customer);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// ✅ อัปเดตข้อมูลลูกค้า
app.put("/customer/update/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const payload = req.body;
    const customer = await prisma.customer.update({
      where: { id },
      data: payload,
    });
    res.json(customer);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// ✅ ลบลูกค้า
app.delete("/customer/delete/:id", async (req, res) => {
  try {
    const id = req.params.id;
    await prisma.customer.delete({ where: { id } });
    res.json({ message: "✅ Customer deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// ✅ ค้นหาชื่อลูกค้าที่ขึ้นต้นด้วย keyword
app.get('/customer/startsWith', async (req, res) => {
    try {
        const keyword = req.body.keyword;
        const customers = await prisma.customer.findMany({
            where: {
                name: {
                    startsWith: keyword
                }
            }
        });
        res.json(customers);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
});


// ✅ ค้นหาชื่อลูกค้าที่ลงท้ายด้วย keyword

app.get('/customer/endsWith', async (req, res) => {
    try {
        const keyword = req.body.keyword;
        const customers = await prisma.customer.findMany({
            where: {
                name: {
                    endsWith: keyword
                }
            }
        });
        res.json(customers);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
});

                

// ✅ ค้นหาชื่อลูกค้าที่มี keyword อยู่ตรงกลาง
app.post("/customer/contains", async (req, res) => {
  try {
    const { keyword } = req.body;
    const customers = await prisma.customer.findMany({
      where: { name: { contains: keyword } },
    });
    res.json(customers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// ✅ เรียงชื่อลูกค้า
app.get("/customer/sortByName", async (req, res) => {
  try {
    const customers = await prisma.customer.findMany({
      orderBy: { name: "asc" },
    });
    res.json(customers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// ✅ ตัวอย่าง route ที่ต้องมี field credit (ต้องเพิ่มใน Prisma Schema ด้วย)
app.get("/customer/creditSummary", async (req, res) => {
  try {
    const creditSum = await prisma.customer.aggregate({
      _sum: { credit: true },
    });
    const creditMax = await prisma.customer.aggregate({
      _max: { credit: true },
    });
    res.json({
      totalCredit: creditSum._sum.credit || 0,
      maxCredit: creditMax._max.credit || 0,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// ✅ เริ่มรันเซิร์ฟเวอร์
app.listen(port, () => {
  console.log(`🚀 Server is running on http://localhost:${port}`);
});
