import { test } from '../fixtures/baseTest';
import { ExcelUtils } from '../utils/ExcelUtils';
import * as path from 'path';

test.describe('Excel Data Management', () => {
    const loginDataPath = path.join(__dirname, '../scratch/test-data/LoginData.xlsx');
    const writeDataPath = path.join(__dirname, '../scratch/test-data/WriteData.xlsx');

    test('Login using Excel data and verify framework level failure capture', async ({ pageManager }) => {
        const loginPage = pageManager.getLoginPage();

        // 1. Read data from Excel
        console.log('--- Reading Excel Data ---');
        const data = ExcelUtils.readExcelAsJson(loginDataPath);
        const username = data[0].username;
        const password = data[0].password;
        console.log(`Username from Excel: ${username}`);
        console.log(`Password from Excel: ${password}`);

        // 2. Perform Login
        await loginPage.goToLoginPage();
        await loginPage.login(username, password);
        console.log('Login submitted');

        /**
         * NOTE: Manual screenshot calls (takeFullPageScreenshot, etc.) have been removed.
         * The framework now automatically captures a screenshot on failure via 
         * the 'afterEach' hook in baseTest.ts and the Playwright config.
         */

        // 3. Write data back to Excel
        console.log('--- Writing Data to Excel ---');
        ExcelUtils.writeToExcel(writeDataPath, [["Suresh IT Success"]], "F6");
        console.log('Data written successfully to WriteData.xlsx at F6');

        // 4. Logout
        await loginPage.logout();
        console.log('Logout completed');
    });
});
