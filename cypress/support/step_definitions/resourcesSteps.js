import { When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { UsersAPI } from "../apiHelper";

When("I request list of resources", () => {
  UsersAPI.getResources().then((res) => {
    cy.wrap(res).as("response");
  });
});

When("I request resource with id {int}", (id) => {
  UsersAPI.getResource(id).then((res) => {
    cy.wrap(res).as("response");
  });
});

Then("the response should contain resource data", () => {
  cy.get("@response").then((response) => {
    expect(response.body.data).to.be.an("array");
  });
});
