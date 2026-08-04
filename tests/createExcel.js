import ExcelJS from "exceljs";

async function createExcel() {

    const workbook = new ExcelJS.Workbook();

    const worksheet = workbook.addWorksheet("Login");

    worksheet.columns = [
        { header: "Username", key: "username", width: 20 },
        { header: "Password", key: "password", width: 20 }
    ];

    worksheet.addRow({
        username: "Admin",
        password: "admin123"
    });

    worksheet.addRow({
        username: "user01",
        password: "Test@123"
    });

    worksheet.addRow({
        username: "manager01",
        password: "Manager@123"
    });

    await workbook.xlsx.writeFile("../data/LoginData.xlsx");

    console.log("Excel Created Successfully");

}

createExcel();