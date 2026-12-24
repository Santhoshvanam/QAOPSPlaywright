
// Class 81 & 82
import test, { expect } from '@playwright/test';
import ExcelJS from 'exceljs';
async function writeexceltest(searchtext,replacetext,change,filepath)
{   
const workbook = new ExcelJS.Workbook();

await workbook.xlsx.readFile(filepath)
    const worksheet = workbook.getWorksheet('Sheet1');
    const output = await readexceltest(worksheet,searchtext);

    const cell = worksheet.getCell(output.row,output.column+change.colchange);
    cell.value =replacetext;
    await workbook.xlsx.writeFile(filepath);
}

async function readexceltest(worksheet,searchtext)
{
    let output = {row: -1,column: -1} 
    worksheet.eachRow((row, rowNumber) => {

        row.eachCell((cell, colNumber) => {
        
             if(cell.value === searchtext)
             {
              output.row=rowNumber;
              output.column=colNumber;
             }
        
        })

    })

    return output;

}




test('upload download excel validations', async({page})=>
{
    const textsearch = 'Mango';
    const updatevalue= 350;
await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
const downloadpromise=page.waitForEvent("download");
await page.getByRole('button', {name:"Download"}).click();
const download = await downloadpromise;
const filepath = "C:\\Users\\Sky is the Limit\\Downloads\\download.xlsx";
await download.saveAs(filepath);
await writeexceltest("Mango",350,{rowchange:0,colchange:2},filepath);
await page.locator("#fileinput").setInputFiles(filepath);

const textlocator = page.getByText(textsearch);
const desiredrow = page.getByRole('row').filter({has:textlocator });
//await expect(desiredrow.locator("#cell-4-undefined")).toContainText(updatevalue);
await expect(desiredrow.locator("#cell-4-undefined")).toContainText(String(updatevalue));
});
