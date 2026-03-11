@auth

Feature: Authentication API Testing

Scenario: Successful login
  When I login with valid credentials
  Then the response status should be 200
  And the response should contain a token

Scenario: Login with missing password
  When I login without password
  Then the response status should be 400

Scenario: Successful registration
  When I register a new user
  Then the response status should be 200

Scenario: Register with missing password
  When I register without password
  Then the response status should be 400