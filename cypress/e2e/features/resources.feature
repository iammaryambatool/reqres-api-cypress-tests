@resources
Feature: Resources API Testing

Scenario: Get list of resources
  When I request list of resources
  Then the response status should be 200
  And the response should contain resource data

Scenario: Get single resource
  When I request resource with id 2
  Then the response status should be 200

Scenario: Get non-existing resource
  When I request resource with id 23
  Then the response status should be 404