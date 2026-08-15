describe("Simple Calculator", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("TC1: หน้าจอแสดงค่า 0 ตอนโหลดครั้งแรก", () => {
    cy.get("#display").should("have.value", "0");
  });

  it("TC2: คูณจำนวนเต็ม (5 * 5 = 25)", () => {
    cy.get(".buttons").contains("5").click();
    cy.get(".buttons").contains("*").click();
    cy.get(".buttons").contains("5").click();
    cy.get(".buttons").contains("=").click();

    cy.get("#display").should("have.value", "25");
  });

  it("TC3: บวกเลขทศนิยม (2.5 + 1.5 = 4)", () => {
    cy.get(".buttons").contains("2").click();
    cy.get(".buttons").contains(".").click();
    cy.get(".buttons").contains("5").click();

    cy.get(".buttons").contains("+").click();

    cy.get(".buttons").contains("1").click();
    cy.get(".buttons").contains(".").click();
    cy.get(".buttons").contains("5").click();

    cy.get(".buttons").contains("=").click();

    cy.get("#display").should("have.value", "4");
  });

  it("TC4: ลบเลขจำนวนเต็ม (9 - 4 = 5)", () => {
    cy.get(".buttons").contains("9").click();
    cy.get(".buttons").contains("-").click();
    cy.get(".buttons").contains("4").click();
    cy.get(".buttons").contains("=").click();

    cy.get("#display").should("have.value", "5");
  });

  it("TC5: หารเลขจำนวนเต็ม (8 / 2 = 4)", () => {
    cy.get(".buttons").contains("8").click();
    cy.get(".buttons").contains("/").click();
    cy.get(".buttons").contains("2").click();
    cy.get(".buttons").contains("=").click();

    cy.get("#display").should("have.value", "4");
  });

  it("TC6: แสดงคำว่า Error เมื่อหารศูนย์ (5 / 0)", () => {
    cy.get(".buttons").contains("5").click();
    cy.get(".buttons").contains("/").click();
    cy.get(".buttons").contains("0").click();
    cy.get(".buttons").contains("=").click();

    cy.get("#display").should("have.value", "Error");
  });

  it("TC7: กดปุ่ม Clear แล้วหน้าจอกลับมาเป็น 0", () => {
    cy.get(".buttons").contains("9").click();
    cy.get(".buttons").contains("9").click();
    cy.get("#display").should("have.value", "99");

    cy.get(".buttons").contains("C").click();
    cy.get("#display").should("have.value", "0");
  });

  it("TC8: คำนวณ 2 ต่อ ลบเสร็จแล้วหาร", () => {
    cy.get(".buttons").contains("1").click();
    cy.get(".buttons").contains("0").click();
    cy.get(".buttons").contains("-").click();
    cy.get(".buttons").contains("4").click();
    cy.get(".buttons").contains("=").click();
    cy.get("#display").should("have.value", "6");

    cy.get(".buttons").contains("/").click();
    cy.get(".buttons").contains("3").click();
    cy.get(".buttons").contains("=").click();
    cy.get("#display").should("have.value", "2");
  });

  it("TC9: กดเลขใหม่หลังกด = แล้วต้องเริ่มเลขใหม่ ไม่ต่อจากค่าเดิม", () => {
    cy.get(".buttons").contains("4").click();
    cy.get(".buttons").contains("+").click();
    cy.get(".buttons").contains("6").click();
    cy.get(".buttons").contains("=").click();
    cy.get("#display").should("have.value", "10");

    cy.get(".buttons").contains("7").click();
    cy.get("#display").should("have.value", "7");
  });

  it("TC10: กดจุดทศนิยมซ้ำในตัวเลขเดียวกันแล้วต้องไม่เพิ่มจุดที่สอง  ( 3..5 = 3.5 )", () => {
    cy.get(".buttons").contains("3").click();
    cy.get(".buttons").contains(".").click();
    cy.get(".buttons").contains(".").click();
    cy.get(".buttons").contains("5").click();

    cy.get("#display").should("have.value", "3.5");
  });
});
