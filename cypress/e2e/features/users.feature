@users
Feature: Users API Testing

@smoke
Scenario: Get list of users
  When I send a GET request to fetch users
  Then the response status should be 200
  And the response should contain user list
  And response time should be less than 2 seconds
  And the user object should have correct schema
  And the page number should be 2

Scenario: Get single user
  When I request user with id 2
  Then the response status should be 200

@negative
Scenario: Get non-existing user
  When I request user with id 23
  Then the response status should be 404

Scenario: Create new user
  When I create a new user
  Then the response status should be 201
  And the response should contain created user details
  And save the user id

Scenario: Update created user
  When I update the created user role
  Then the response status should be 200
  And the role should be updated to superadmin

Scenario: Delete created user
  When I delete the created user
  Then the response status should be 204