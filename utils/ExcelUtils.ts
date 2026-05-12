import * as XLSX from 'xlsx';

/**
 * WHY THIS CLASS?
 * Instead of writing complex Excel reading code inside every test,
 * we put it all here in one "Utility" class.
 * This makes our tests cleaner and readable.
 */
export class ExcelUtils {
  /**
   * Reads data from an Excel sheet and converts it to JSON format.
   * @param filePath Path to the Excel file.
   * @param sheetIndex Index of the sheet to read (default is 0).
   * @returns Array of objects representing the sheet data.
   */
  static readExcelAsJson(filePath: string, sheetIndex: number = 0): any[] {
    const workbook = XLSX.readFile(filePath);
    const sheetName = workbook.SheetNames[sheetIndex];
    const sheet = workbook.Sheets[sheetName];
    return XLSX.utils.sheet_to_json(sheet);
  }

  /**
   * Returns the total number of rows in the specified Excel sheet.
   * @param filePath Path to the Excel file.
   * @param sheetIndex Index of the sheet (default is 0).
   * @returns Total number of data rows.
   */
  static getRowCount(filePath: string, sheetIndex: number = 0): number {
    const data = this.readExcelAsJson(filePath, sheetIndex);
    return data.length;
  }

  /**
   * Writes data (Array of Arrays) to an Excel sheet starting at a specific cell.
   * @param filePath Path to the Excel file.
   * @param data Data to write (e.g., [["Value1", "Value2"]]).
   * @param origin Starting cell address (e.g., "F6").
   * @param sheetIndex Index of the sheet (default is 0).
   */
  static writeToExcel(filePath: string, data: any[][], origin: string, sheetIndex: number = 0): void {
    const workbook = XLSX.readFile(filePath);
    const sheetName = workbook.SheetNames[sheetIndex];
    const sheet = workbook.Sheets[sheetName];
    
    XLSX.utils.sheet_add_aoa(sheet, data, { origin });
    XLSX.writeFile(workbook, filePath);
  }
}
