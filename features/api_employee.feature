@api
Feature: Employee API

  Scenario: List employees via REST API
    Given I have a valid API access token
    When I request all employees via the API
    Then the API response status should be 200

  Scenario Outline: Create employee via REST API
    Given I have a valid API access token
    When I create an employee "<FirstName>" "<LastName>" via the API
    Then the API response status should be 200
    And the created employee first name should be "<FirstName>"

    Examples:
      | FirstName | LastName   |
      | API       | BDDTest    |
      | chetan    | Raskar     |
