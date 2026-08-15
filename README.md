# Cypress Calculator Demo

Small hands-on project for **Software Testing and Verification (01418474)**.
Applies **Cypress** (E2E testing tool) to a simple calculator web app.

📺 [Presentation video](https://www.youtube.com/watch?v=X92S9cksuQM)

> Note: this repo is not the exact code shown in the video — it's a
> from-scratch rebuild covering the same idea (testing a calculator with
> Cypress).

## Project structure

```
cypress-calculator-demo/
├── index.html                # calculator UI
├── style.css                  # calculator styling
├── script.js                   # calculator logic (vanilla JS, no framework)
├── cypress.config.js           # Cypress config (baseUrl etc.)
├── cypress/
│   ├── e2e/
│   │   └── calculator.cy.js    # E2E test suite
│   └── support/
│       └── e2e.js               # Cypress support file
└── package.json
```

## Setup

```bash
npm install
```

## Running the tests

You need the app served locally first, then run Cypress in a second terminal:

```bash
# terminal 1: serve the app
npm start

# terminal 2: open the Cypress test runner (interactive)
npm run cy:open

# or run headlessly (CI-style)
npm run cy:run
```

> **Note (Windows):** if the Cypress window stays blank or hangs on launch,
> it may be an Electron/Chromium compatibility issue with your system. Try:
> ```bash
> set ELECTRON_EXTRA_LAUNCH_ARGS=--no-sandbox --disable-gpu
> npx cypress open --browser chrome
> ```

## Test cases (`cypress/e2e/calculator.cy.js`)

| ชื่อเทส | สิ่งที่ตรวจสอบ |
|---|---|
| หน้าจอแสดงค่า 0 ตอนโหลดหน้าเว็บครั้งแรก | ค่าเริ่มต้น |
| คูณเลขจำนวนเต็มสองตัวได้ถูกต้อง (5 * 5 = 25) | การคูณ |
| บวกเลขทศนิยมสองตัวได้ถูกต้อง (2.5 + 1.5 = 4) | การบวก |
| ลบเลขจำนวนเต็มสองตัวได้ถูกต้อง (9 - 4 = 5) | การลบ |
| หารเลขจำนวนเต็มสองตัวได้ถูกต้อง (8 / 2 = 4) | การหาร |
| แสดงคำว่า Error เมื่อหารศูนย์ (5 / 0) | หารศูนย์ |
| กดปุ่ม Clear แล้วหน้าจอกลับมาเป็น 0 | ปุ่ม Clear |
| คำนวณต่อเนื่องหลายขั้นตอนได้ถูกต้อง (ลบแล้วตามด้วยหาร) | คำนวณต่อเนื่อง |
| กดเลขใหม่หลังกด = แล้วต้องเริ่มตัวเลขใหม่ ไม่ต่อจากผลลัพธ์เดิม | หลังกด = |
| กดจุดทศนิยมซ้ำในตัวเลขเดียวกันแล้วไม่เพิ่มจุดที่สอง (3..5 ยังคงเป็น 3.5) | จุดทศนิยมซ้ำ |
