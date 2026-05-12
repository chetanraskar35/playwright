import * as fs from 'fs';
import * as path from 'path';

async function globalSetup() {
  const resultsDir = path.resolve(process.cwd(), 'allure-results');
  
  if (!fs.existsSync(resultsDir)) {
    fs.mkdirSync(resultsDir, { recursive: true });
  }

  const envData = `OS=${process.platform}
NodeVersion=${process.version}
Project=FrameworkBasic
Environment=QA
Maintainer=Antigravity
`;

  fs.writeFileSync(path.join(resultsDir, 'environment.properties'), envData);
  console.log('Allure environment properties generated.');
}

export default globalSetup;
