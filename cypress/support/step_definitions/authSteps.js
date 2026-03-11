import { When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { UsersAPI } from "../apiHelper";

When("I login with valid credentials", () => {
  UsersAPI.login({
    email: "eve.holt@reqres.in",
    password: "cityslicka",
  }).then((res) => {
    cy.wrap(res).as("response");
  });
});

When("I login without password", () => {
  UsersAPI.login({
    email: "eve.holt@reqres.in",
  }).then((res) => {
    cy.wrap(res).as("response");
  });
});

When("I register a new user", () => {
  UsersAPI.register({
    email: "eve.holt@reqres.in",
    password: "pistol",
  }).then((res) => {
    cy.wrap(res).as("response");
  });
});

When("I register without password", () => {
  UsersAPI.register({
    email: "sydney@fife",
  }).then((res) => {
    cy.wrap(res).as("response");
  });
});

Then("the response should contain a token", () => {
  cy.get("@response").then((response) => {
    expect(response.body).to.have.property("token");
  });
});
