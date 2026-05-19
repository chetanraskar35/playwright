import * as fs from 'fs';
import * as path from 'path';

/**
 * CONCEPT: GLOBAL SETUP LIFECYCLE HOOK
 * Under the hood: Playwright runs this function exactly ONCE before starting any browser instances 
 * or test workers.
 * Why: This is perfect for high-level operations like setting up database connections,
 * preparing clean directory structures, or generating dynamic config files.
 */
async function globalSetup() {
  // Define where Allure test results are outputted
  const resultsDir = path.resolve(process.cwd(), 'allure-results');
  
  // Under the hood: Ensure the output directory exists. If not, create it recursively.
  if (!fs.existsSync(resultsDir)) {
    fs.mkdirSync(resultsDir, { recursive: true });
  }

  /**
   * CONCEPT: ALLURE ENVIRONMENT PROPERTIES
   * Why: Allure reports can show environment parameters (like OS version, Node version, project metadata) 
   * in a dedicated UI widget.
   * Under the hood: Allure automatically reads a file named 'environment.properties' 
   * in the results folder and parses it into key-value pairs for the HTML dashboard.
   */
  const envData = `OS=${process.platform}
NodeVersion=${process.version}
Project=FrameworkBasic
Environment=QA
Maintainer=Antigravity
`;

  // Write the environment file synchronously to ensure it is completed before tests begin
  fs.writeFileSync(path.join(resultsDir, 'environment.properties'), envData);
  console.log('Allure environment properties generated.');
}

export default globalSetup;

