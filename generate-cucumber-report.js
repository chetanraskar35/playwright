/**
 * CONCEPT: Cucumber HTML Report Aggregation
 * Why: When tests run, Cucumber or 'playwright-bdd' spits out raw execution statistics in JSON format.
 * While useful for CI/CD integrations, JSON is not human-readable.
 * 
 * Under the hood: 'multiple-cucumber-html-reporter' is a Node.js package that scans a target directory 
 * for these Cucumber JSON files, aggregates the results, and parses them into a sleek, visual HTML dashboard.
 */
const report = require('multiple-cucumber-html-reporter');

report.generate({
    // Under the hood: The folder where Playwright BDD outputted the raw cucumber JSON results.
    jsonDir: './reports/',
    
    // The directory where the final compiled self-contained HTML report dashboard will be generated.
    reportPath: './reports/cucumber-html-report/',
    
    // Custom metadata displayed on the report page to help stakeholders see under what circumstances tests were executed.
    metadata:{
        browser: {
            name: 'chrome',
            version: 'latest'
        },
        device: 'Local machine',
        platform: {
            name: 'windows',
            version: '10'
        }
    },
    
    // Extra metrics displayed in the report sidebars.
    customData: {
        title: 'Run info',
        data: [
            {label: 'Project', value: 'Playwright BDD Framework'},
            {label: 'Release', value: '1.0.0'},
            {label: 'Cycle', value: 'Regression'}
        ]
    }
});

