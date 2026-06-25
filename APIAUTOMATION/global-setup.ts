import * as fs from 'fs';
import * as path from 'path';

async function globalSetup() {
  const resultsDir = path.resolve(process.cwd(), 'allure-results');
  if (!fs.existsSync(resultsDir)) {
    fs.mkdirSync(resultsDir, { recursive: true });
  }

  const envData = `Project=APIAUTOMATION
OS=${process.platform}
NodeVersion=${process.version}
Environment=${process.env.ENVIRONMENT || 'QA'}
API_BASE_URL=${process.env.API_BASE_URL || 'https://ctcorphyd.com/SureshIT'}
`;

  fs.writeFileSync(path.join(resultsDir, 'environment.properties'), envData);
  console.log('APIAUTOMATION: Allure environment properties generated.');
}

export default globalSetup;
