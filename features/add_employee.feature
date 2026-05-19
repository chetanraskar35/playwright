@regression
Feature: Add Employee

  Scenario Outline: Successfully add a new employee: <FirstName> <LastName>
    Given I login to the application
    And I navigate to the Add Employee page
    When I enter employee details "<FirstName>" and "<LastName>"
    And I save the employee
    Then the employee "<FirstName> <LastName>" should be added successfully
    And I logout of the application

    Examples:
      | FirstName | LastName |
      | chetan    | Raskar   |
