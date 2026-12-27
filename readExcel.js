const ExcelJS = require('exceljs');

async function readExcel() {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile('Obsqura Testing.xlsx');

  const worksheet = workbook.getWorksheet('Sheet1');

  worksheet.eachRow((row, rowNumber) => {
    console.log(`Row ${rowNumber}:`);
    row.eachCell((cell, colNumber) => {
      console.log(`  Column ${colNumber}: ${cell.text}`);
    });
  });
}

readExcel();