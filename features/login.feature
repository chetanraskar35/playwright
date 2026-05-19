Feature: User Login

  Scenario: Successful login with valid credentials
    Given I login to the application
    Then I should be redirected to the dashboard
    And I logout of the application
