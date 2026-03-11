import { When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { UsersAPI } from "../apiHelper";

let response;
let userId;

const newUser = {
  name: "Jane Doe",
  job: "QA Engineer",
};

const updatedUser = {
  name: "Jane Doe",
  job: "Super Admin",
};

When("I send a GET request to fetch users", () => {
  UsersAPI.getUsers().then((res) => {
    cy.wrap(res).as("response");
  });
});

When("I request user with id {int}", (id) => {
  UsersAPI.getSingleUser(id).then((res) => {
    cy.wrap(res).as("response");
  });
});

When("I create a new user", () => {
  UsersAPI.createUser(newUser).then((res) => {
    cy.wrap(res).as("response");
    userId = res.body.id;
  });
});

When("I update the created user role", () => {
  UsersAPI.updateUser(userId, updatedUser).then((res) => {
    cy.wrap(res).as("response");
  });
});

When("I delete the created user", () => {
  UsersAPI.deleteUser(userId).then((res) => {
    cy.wrap(res).as("response");
  });
});

Then("the response status should be {int}", (status) => {
  cy.get("@response").then((response) => {
    expect(response.status).to.eq(status);
  });
});

Then("the response should contain user list", () => {
  cy.get("@response").then((response) => {
    expect(response.body).to.include.keys("data", "total", "page", "per_page");
    expect(response.body.data).to.be.an("array");
  });
});

Then("response time should be less than 2 seconds", () => {
  cy.get("@response").then((response) => {
    expect(response.duration).to.be.lessThan(2000);
  });
});

Then("the response should contain created user details", () => {
  cy.get("@response").then((response) => {
    expect(response.body.name).to.eq(newUser.name);
    expect(response.body.job).to.eq(newUser.job);
  });
});

Then("save the user id", () => {
  expect(userId).to.not.be.undefined;
});

Then("the role should be updated to superadmin", () => {
  cy.get("@response").then((response) => {
    expect(response.body.job).to.eq("Super Admin");
  });
});

Then("the user object should have correct schema", () => {
  cy.get("@response").then((response) => {
    expect(response.body.data[0]).to.have.keys(
      "id",
      "email",
      "first_name",
      "last_name",
      "avatar",
    );
  });
});

Then("the page number should be {int}", (page) => {
  cy.get("@response").then((response) => {
    expect(response.body.page).to.eq(page);
  });
});
