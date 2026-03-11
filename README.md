# ReqRes API Automation - Cypress + Cucumber

## Overview

This project contains automated API tests for the ReqRes REST API using Cypress and Cucumber (BDD).

The goal is to validate API functionality including:

- CRUD operations for users
- Resource retrieval
- Authentication endpoints
- Negative scenarios
- Response validation

## Tech Stack

- Cypress
- Cucumber BDD
- JavaScript
- ReqRes API

## Project Structure

cypress
e2e/features
users.feature
resources.feature
auth.feature

support
apiHelper.js
step_definitions
usersSteps.js
resourcesSteps.js
authSteps.js

## Test Coverage

Users API

- Get users list
- Get single user
- Get non-existing user
- Create user
- Update user
- Delete user

Resources API

- Get resource list
- Get single resource
- Get non-existing resource

Authentication API

- Login success
- Login failure
- Register success
- Register failure

## Setup

Install dependencies:

npm install

Run tests:

npx cypress open

or

npx cypress run

## Assumptions

- ReqRes API key is required for testing.
- Some endpoints only work with specific test data.
- Tests are designed to run independently.
