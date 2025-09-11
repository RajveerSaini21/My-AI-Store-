export class User {
    constructor({ firstName, lastName, phone, company, password }) {
      this.firstName = firstName || "";
      this.lastName = lastName || "";
      this.phone = phone || "";
      this.company = company || "";
      this.password = password || "";
    }
  
    // Example: full name
    getFullName() {
      return `${this.firstName} ${this.lastName}`;
    }
  
    // Example: validation
    isValid() {
      return (
        this.firstName &&
        this.lastName &&
        this.phone &&
        this.password.length >= 8
      );
    }
  }
  