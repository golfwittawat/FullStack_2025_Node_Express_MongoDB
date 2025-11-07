<!-- https://www.mongodb.com/  -->
https://www.mongodb.com/

สมัครด้วย google

golflovezaz0@gmail.com
-------------------------------

Connect to Cluster0
Username:golflovezaz0_db_user
Password:Zt3GZ669w3ZSLWli

Connecting with MongoDB Driver
1.Select your driver and version
Node.js 6.7

2. Install your driver
npm install mongodb

3. Add your connection string into your application code

mongodb+srv://golflovezaz0_db_user:Zt3GZ669w3ZSLWli@cluster0.buueipx.mongodb.net/?appName=Cluster0



The password for golflovezaz0_db_user is included in the connection string for your first time setup. This password will not be available again after exiting this connect flow.


node --watch server.ts
<!-- -------------------------------------------------------------------------------------------------- -->
<!-- ติดตั้ง package.json -->
npm init

<!-- ติดตั้ง Express -->
npm i express --save

<!-- ติดตั้ง body-parser เพื่อรับค่าจากฟอร์มจากinput ที่POST get put delete-->
npm i body-parser

<!-- ติดตั้งอ่านค่าคอนฟิก ต่อฐานข้อมูล -->
npm i dotenv


<!-- ติดตั้ง typescript-->
npm i typescript ts-node @types/node --save-dev

<!--Intro to Prisma & Express -->
<!-- https://www.prisma.io/ -->
<!-- ใช้ในการคิวรี่ แบบjson ฟรี-->
npm i prisma --save-dev
-----------------------
<!-- คำสั่งไปสร้างฐานข้อมูลในMongodb -->
npx prisma db push

npx prisma init --db

<!-- npx เชื่อมต่อกับแหล่งข้อมูล-->
npx prisma init --datasource-provider mongodb

<!-- ต่อไปเชื่อม MongoDB >>>> Project0/Clusters>>>Browse Collections>>หน้าสร้างดาต้าเบส-->
ไปที่เวป   สร้างดาต้าเบส
Database name:db_fullstack_2025  <<<<<< ชื่อดาต้าเบส
Collection name:User   <<<<<< ชื่อตาราง
Additional Preferences:ไม่ต้องใส่
กดสร้าง



 <!-- 2. ตั้งค่า DATABASE_URL ใน .env -->
mongodb+srv://golflovezaz0_db_user:<db_password>@cluster0.buueipx.mongodb.net/<db_Name>?appName=Cluster0


DATABASE_URL="mongodb+srv://golflovezaz0_db_user:Zt3GZ669w3ZSLWli@cluster0.buueipx.mongodb.net/db_fullstack_2025?appName=Cluster0"

 <!-- 3. เพิ่ม Model ใน schema.prisma (ถ้าต้องการ) -->
model Customer {
  id        String   @id @default(auto()) @map("_id") @db.ObjectId
  name      String
  email     String   @unique
  phone     String
  createdAt DateTime @default(now())
}

<!-- เพื่ม prisma.config.ts -->
<!-- // 🚀 เพิ่มบรรทัดนี้: -->
import "dotenv/config";

 <!-- 4. Generate Prisma Client -->
npx prisma generate



<!-- สร้างไฟล์ server.ts -->
const express = require("express");
const bodyParser = require("body-parser");
const dotenv = require("dotenv");
const port = 3000;

const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

dotenv.config();

const app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/check-db-connection", async (req, res) => {
    try {
        await prisma.$connect();
        res.send({ message: "Connected to the database" });
    } catch (error) {
        res.status(500).send({ error: "Cannot connect to database" });
    }
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});


<!-- รันไฟล์ server -->
node --watch server.ts


<!-- ทดสอบยิงAPI -->
http://localhost:3000/check-db-connection


<!-- 5. Push schema ไปยัง database (สำหรับ MongoDB จะไม่สร้าง migration) -->
npx prisma db push


-------------------------
แก้ไข
ขอบคุณที่ส่งผล `dir` มา ✅
ตอนนี้ผมเห็นสาเหตุของปัญหา *ชัด 100%* แล้วครับ

### ❗ Error เกิดจากไฟล์นี้

```
prisma.config.ts
```

ไฟล์นี้ไม่ควรมีในโปรเจค Prisma ปกติ
และ Prisma กำลังพยายามอ่านมันเป็น config แต่ไม่เจอ `DATABASE_URL` เลย error

---

### ✅ วิธีแก้แบบง่ายที่สุด

**ลบไฟล์นี้ทิ้งเลย**

```
prisma.config.ts
```

จากนั้นรันใหม่:

```bash
npx prisma generate
```

ถ้าสำเร็จแล้วรัน:

```bash
npx prisma db push
```

---
### เปิด Prisma Studio ดูข้อมูล
```bash
npx prisma studio
```

### ✅ ตรวจสอบว่า `.env` ถูกต้อง

เปิดไฟล์ `.env` ต้องมีแบบนี้ **ไม่มีตัวอื่น ไม่มีคอมเมนต์ก่อนหน้า**

```env
DATABASE_URL="mongodb+srv://golflovezaz0_db_user:Zt3GZ669w3ZSLWli@cluster0.buueipx.mongodb.net/db_fullstack_2025?appName=Cluster0"
```

> แก้ `YOUR_PASSWORD` เป็นรหัสจริงของคุณค่ะ/ครับ

*อย่าเขียน DATABASE_URL ใน Terminal นะ — เขียนในไฟล์ `.env` เท่านั้น*

---

### 🛠 เช็คไฟล์สำคัญ

โฟลเดอร์ `prisma/` ต้องมี:

```
prisma/schema.prisma
```

ดูว่า `schema.prisma` มีแบบนี้:

```prisma
datasource db {
  provider = "mongodb"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}
```

---

### 🌟 อธิบายสั้นๆ

| ปัญหา                                     | สาเหตุ                                            |
| ----------------------------------------- | ------------------------------------------------- |
| Prisma หา DATABASE_URL ไม่เจอ             | เพราะ Prisma ไปอ่าน `prisma.config.ts` แทน `.env` |
| คุณเขียน `DATABASE_URL="..."` ใน terminal | Windows คิดว่าเป็นคำสั่ง                          |

---

### ✅ สรุปสิ่งที่ต้องทำ

1️⃣ ลบไฟล์ `prisma.config.ts`
2️⃣ ตรวจไฟล์ `.env` ให้มี DATABASE_URL
3️⃣ รันคำสั่ง:

```bash
npx prisma generate
npx prisma db push
```

---

ถ้าคุณต้องการ ผมทำ template ให้เลยได้:

* Node.js + Express
* Prisma + MongoDB
* CRUD ตัวอย่าง
* .env พร้อมเชื่อม MongoDB
* Script start พร้อม `nodemon`
----------------------------------------------------------------------

<!-- #################  EP5  ######################### -->
มีแก้ไขไฟล์ server.ts ใหม่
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


schema.prisma ของคุณเขียนได้ดีมากแล้ว — โครงสร้างมีความสัมพันธ์ครบทั้ง
Customer → Order → Product ซึ่งเหมาะสำหรับระบบร้านค้า / E-Commerce
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "mongodb"
  url      = env("DATABASE_URL")
}

model Customer {
  id        String   @id @default(auto()) @map("_id") @db.ObjectId
  name      String
  email     String   @unique
  phone     String
  credit    Float    @default(0) // ✅ ใช้ Float ปกติ (ไม่ต้องใส่ ?)
  createdAt DateTime @default(now())

  orders    Order[]  // ✅ ชื่อเป็นพหูพจน์เพื่อความสื่อความหมาย
}

model Order {
  id          String   @id @default(auto()) @map("_id") @db.ObjectId
  customerId  String   @db.ObjectId        // ✅ เพิ่ม @db.ObjectId เพื่อให้ Prisma จัดการ Mongo ObjectId ได้ถูกต้อง
  amount      Float
  createdAt   DateTime @default(now())

  customer    Customer @relation(fields: [customerId], references: [id])
  products    Product[] // ✅ พหูพจน์เพื่อให้อ่านง่ายและตรงความหมาย
}

model Product {
  id        String   @id @default(auto()) @map("_id") @db.ObjectId
  name      String
  price     Float
  orderId   String   @db.ObjectId         // ✅ เพิ่มเพื่อรองรับ Mongo ObjectId
  order     Order    @relation(fields: [orderId], references: [id])
}




หลังแก้ไขแล้วให้รัน 3 คำสั่งนี้
npx prisma format
npx prisma generate
npx prisma db push




<!-- รันไฟล์ server -->
node --watch server.ts

เปิดเครื่องมือยิงAPI Flaspost
สร้างรีเควสเข้าไปที่

http://localhost:3000/customer/create


ส่งเป็นPOST
--------------------------------
{

"name":"Golf Dev",
"email":"golf@example.com",
"phone":"0123456789",
"credit":200000,
}
------------------------------------
{

"name":"Test",
"email":"test@example.com",
"phone":"0198885589",
"credit":200000,
}
--------------------------
ทดสอบ ping ac-0fwp4kh-shard-00-00.buueipx.mongodb.net
หรือ nslookup ac-0fwp4kh-shard-00-00.buueipx.mongodb.net

ทดสอบเรียก GET 
http://localhost:3000/customer/list

จะต้องแสดงข้อมูล 2 ชุดที่สร้างเข้าไป


✅ สรุปวิธีแก้ให้ครบ

ไปที่ MongoDB Atlas → Network Access → Add IP Address
✅ เลือก “Allow access from anywhere (0.0.0.0/0)”

แก้ .env ให้เป็นแบบนี้:

DATABASE_URL="mongodb+srv://golflovezaz0_db_user:Zt3GZ669w3ZSLWli@cluster0.buueipx.mongodb.net/db_fullstack_2025?retryWrites=true&w=majority&tls=true"


ลบหรือคอมเมนต์บรรทัดนี้:

# PRISMA_CLIENT_ENGINE_TYPE=dataproxy


รันใหม่:

npx prisma generate
npx prisma db push

<!-- รันไฟล์ server -->
node --watch server.ts


OK ผ่าน

----- ทดสอบค้นหาทั้งหมด ----------
GET
http://localhost:3000/customer/list
----- ทดสอบค้นหาด้วย ID ----------
GET
http://localhost:3000/customer/detail/690d95e656ec42a28acfd39c

----- ทดสอบอัพเดทหรือPUTข้อมูลด้วย ID ----------
PUT
http://localhost:3000/customer/update/690d95e656ec42a28acfd39c

----- ทดสอบลบหรือDELETEข้อมูลด้วย ID ----------
DELETE
http://localhost:3000/customer/delete/690d95e656ec42a28acfd39c


----- ทดสอบลบหรือDELETEข้อมูลด้วย ID ----------
GET
http://localhost:3000/customer/startsWith

2️⃣ ใน Postman ให้ส่งแบบนี้เท่านั้น

ไปที่ Body

เลือก raw

เลือก JSON (จาก dropdown ด้านขวา)

ใส่เนื้อหานี้ในกล่องข้อความ:
{
  "keyword": "Test"
}


__ ผลลัทธ__
[
1 items
0
:
{
6 items
"id":"690d985e56ec42a28acfd39d"
"name":"Test "
"email":"test@example.com"
"phone":"0198885589"
"credit":200000
"createdAt":"2025-11-07T06:57:34.874Z"
}
]

----- ทดสอบลบหรือDELETEข้อมูลด้วย ID ----------
GET
http://localhost:3000/customer/startsWith


// ✅ ค้นหาชื่อลูกค้าที่ลงท้ายด้วย keyword
GET
http://localhost:3000/customer/endsWith

ใส่เนื้อหานี้ในกล่องข้อความ:
{
  "keyword": "t "
}
__ ผลลัทธ__

[
1 items
0
:
{
6 items
"id":"690d985e56ec42a28acfd39d"
"name":"Test "
"email":"test@example.com"
"phone":"0198885589"
"credit":200000
"createdAt":"2025-11-07T06:57:34.874Z"
}
]