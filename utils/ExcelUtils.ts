import * as XLSX from 'xlsx';

/**
 * CONCEPT: DATA-DRIVEN TESTING (DDT) WITH EXCEL UTILITIES
 * Why:
 * Hardcoding test data (names, IDs, addresses) inside test scripts is a bad practice.
 * Enterprise frameworks isolate test data in external spreadsheets (like Excel). 
 * This class abstracts the low-level sheet read/write parsing using the popular 'xlsx' library, 
 * exposing simple interfaces to retrieve tables or write results back (e.g. marking "Pass/Fail" in Excel).
 * 
 * Under the hood:
 * - A 'Workbook' represents the entire physical `.xlsx` file.
 * - Each file contains an array of 'SheetNames'.
 * - Individual sheets (Worksheets) hold rows, columns, and cell addresses.
 */
export class ExcelUtils {
  
  /**
   * Method Name: readExcelAsJson
   * Concept: Spreadsheet Deserialization
   * Under the hood:
   * 1. 'XLSX.readFile(filePath)' synchronously loads the file and streams it into a structured JSON workbook object.
   * 2. We extract the sheet name based on the 0-indexed sheet selection.
   * 3. 'XLSX.utils.sheet_to_json()' parses the worksheet cells into an array of Javascript objects,
   *    automatically mapping the first row of columns as object keys (headers) and subsequent rows as values.
   */
  static readExcelAsJson(filePath: string, sheetIndex: number = 0): any[] {
    const workbook = XLSX.readFile(filePath);
    const sheetName = workbook.SheetNames[sheetIndex];
    const sheet = workbook.Sheets[sheetName];
    return XLSX.utils.sheet_to_json(sheet);
  }

  /**
   * Method Name: getRowCount
   * Concept: Data Row Counting
   * Under the hood: Parses the sheet to JSON and returns the total array length, representing total data rows.
   */
  static getRowCount(filePath: string, sheetIndex: number = 0): number {
    const data = this.readExcelAsJson(filePath, sheetIndex);
    return data.length;
  }

  /**
   * Method Name: writeToExcel
   * Concept: In-Place Excel Writing (Reporting back)
   * Why: Sometimes we want our automation script to write execution status codes, generated IDs,
   * or dates back into specific columns in our Excel files.
   * 
   * Under the hood:
   * 1. Loads the workbook and extracts the target sheet.
   * 2. 'XLSX.utils.sheet_add_aoa' adds an "Array of Arrays" (AOA) to the worksheet starting at a specific cell address (e.g., "E5").
   *    For example, passing `[["Passed"]]` will overwrite cell E5 with "Passed".
   * 3. 'XLSX.writeFile(workbook, filePath)' streams the updated workbook object back into the physical file system.
   */
  static writeToExcel(filePath: string, data: any[][], origin: string, sheetIndex: number = 0): void {
    const workbook = XLSX.readFile(filePath);
    const sheetName = workbook.SheetNames[sheetIndex];
    const sheet = workbook.Sheets[sheetName];
    
    // Inserts the matrix data at the exact target cell origin (e.g. "F6")
    XLSX.utils.sheet_add_aoa(sheet, data, { origin });
    // Save workbook changes back to the disk file
    XLSX.writeFile(workbook, filePath);
  }
}

