import { Given, When, Then } from './fixtures';
import { expect } from '@playwright/test';

/**
 * CONCEPT: POM NAVIGATION DELEGATION
 * Under the hood: Retrieves the cached 'HomePage' and executes the 'clickAddEmployee()' action.
 * Remember, all locator checks and iframe resolving are hidden away inside the Page Object itself!
 */
Given('I navigate to the Add Employee page', async ({ pageManager }) => {
  const homePage = pageManager.getHomePage();
  await homePage.clickAddEmployee();
});

/**
 * CONCEPT: MULTIPLE GHERKIN PARAMS
 * Gherkin Syntax: "When I enter employee details 'Rahul' and 'Sharma'"
 * Under the hood: Extracts the parameters sequentially and forwards them directly to our POM method.
 */
When('I enter employee details {string} and {string}', async ({ pageManager }, firstName, lastName) => {
  const homePage = pageManager.getHomePage();
  await homePage.fillEmployeeDetails(firstName, lastName);
});

/**
 * CONCEPT: FORM SUBMISSION TRIGGER
 */
When('I save the employee', async ({ pageManager }) => {
  const homePage = pageManager.getHomePage();
  await homePage.saveEmployee();
});

/**
 * CONCEPT: VISIBILITY-BASED SUCCESS ASSERTION
 * Why: 
 * How do we know an employee was added successfully in this web application? 
 * Upon saving, the server updates, and the application renders the saved details along with a "Back" button.
 * By verifying that the "Back" button is visible inside the frame within 10 seconds, 
 * we assert that the submit succeeded and the application returned to the correct state.
 */
Then('the employee {string} should be added successfully', async ({ pageManager }) => {
  const homePage = pageManager.getHomePage();
  // We use our custom wrapper's visibility assertion with a 10s wait window to accommodate server lag.
  await homePage.verifyElementVisible(homePage.backBtn, 10000, 'Back Button');
});

