import ExcelJS from "exceljs";

async function readExcel() {

    const workbook = new ExcelJS.Workbook();

 await workbook.xlsx.readFile("../data/LoginData.xlsx");

    const worksheet = workbook.getWorksheet("Login");

    worksheet.eachRow((row, rowNumber) => {

        if (rowNumber > 1) {

            console.log(

                row.getCell(1).value,

                row.getCell(2).value

            );

        }

    });

}

readExcel();