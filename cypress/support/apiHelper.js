export class UsersAPI {
  static apiKey = "reqres_9a48f31a216349d09ffc7775d7badc8b";

  static getUsers(page = 2) {
    return cy.request({
      method: "GET",
      url: `https://reqres.in/api/users?page=${page}`,
      headers: {
        "x-api-key": this.apiKey,
      },
    });
  }

  static getSingleUser(id) {
    return cy.request({
      method: "GET",
      url: `https://reqres.in/api/users/${id}`,
      headers: {
        "x-api-key": this.apiKey,
      },
      failOnStatusCode: false,
    });
  }

  static createUser(data) {
    return cy.request({
      method: "POST",
      url: `https://reqres.in/api/users`,
      headers: {
        "x-api-key": this.apiKey,
      },
      body: data,
    });
  }

  static updateUser(id, data) {
    return cy.request({
      method: "PUT",
      url: `https://reqres.in/api/users/${id}`,
      headers: {
        "x-api-key": this.apiKey,
      },
      body: data,
    });
  }

  static deleteUser(id) {
    return cy.request({
      method: "DELETE",
      url: `https://reqres.in/api/users/${id}`,
      headers: {
        "x-api-key": this.apiKey,
      },
    });
  }

  // RESOURCES
  static getResources() {
    return cy.request({
      method: "GET",
      url: "https://reqres.in/api/unknown",
      headers: { "x-api-key": this.apiKey },
    });
  }

  static getResource(id) {
    return cy.request({
      method: "GET",
      url: `https://reqres.in/api/unknown/${id}`,
      headers: { "x-api-key": this.apiKey },
      failOnStatusCode: false,
    });
  }

  // AUTH
  static login(user) {
    return cy.request({
      method: "POST",
      url: "https://reqres.in/api/login",
      headers: { "x-api-key": this.apiKey },
      body: user,
      failOnStatusCode: false,
    });
  }

  static register(user) {
    return cy.request({
      method: "POST",
      url: "https://reqres.in/api/register",
      headers: { "x-api-key": this.apiKey },
      body: user,
      failOnStatusCode: false,
    });
  }
}
