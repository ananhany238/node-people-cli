const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let people = [];

//  function for asking questions
function ask(question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => resolve(answer));
  });
}

//  data for 10 people
async function enterPeople() {
  people = [];

  for (let i = 0; i < 10; i++) {
    console.log(`\nEnter data for person ${i + 1}:`);

    const id = await ask("ID: ");
    const firstName = await ask("First Name: ");
    const lastName = await ask("Last Name: ");
    const age = await ask("Age: ");
    const city = await ask("City: ");

    people.push({
      id,
      firstName,
      lastName,
      age,
      city
    });
  }

  console.log("\n 10 people added successfully!\n");
  menu();
}

//View all people
function viewAll() {
  if (people.length === 0) {
    console.log("\n No data available.\n");
    return;
  }

  console.log("\nAll People:");
  people.forEach((person) => {
    console.log(person);
  });
  console.log();
}

// View specific person
async function viewSpecific() {
  const id = await ask("Enter ID to search: ");
  const person = people.find((p) => p.id === id);

  if (person) {
    console.log("\nPerson Found:");
    console.log(person);
  } else {
    console.log("\n Person not found.");
  }
  console.log();
}

//  Delete specific person
async function deleteSpecific() {
  const id = await ask("Enter ID to delete: ");
  const index = people.findIndex((p) => p.id === id);

  if (index !== -1) {
    people.splice(index, 1);
    console.log("\nPerson deleted successfully.\n");
  } else {
    console.log("\n Person not found.\n");
  }
}

// Delete all people
function deleteAll() {
  people = [];
  console.log("\n All people deleted.\n");
}

// View full name + city
function viewFullNameAndCity() {
  if (people.length === 0) {
    console.log("\n No data available.\n");
    return;
  }

  console.log("\nFull Name and City:");
  people.forEach((person) => {
    console.log(
      `Full Name: ${person.firstName} ${person.lastName} | City: ${person.city}`
    );
  });
  console.log();
}

// Main menu
async function menu() {
  console.log(" MENU ");
  console.log("1. Enter 10 People");
  console.log("2. View All People");
  console.log("3. View Specific Person");
  console.log("4. Delete Specific Person");
  console.log("5. Delete All People");
  console.log("6. View Full Name and City");
  console.log("7. Exit");

  const choice = await ask("Choose an option: ");

  switch (choice) {
    case "1":
      await enterPeople();
      break;
    case "2":
      viewAll();
      break;
    case "3":
      await viewSpecific();
      break;
    case "4":
      await deleteSpecific();
      break;
    case "5":
      deleteAll();
      break;
    case "6":
      viewFullNameAndCity();
      break;
    case "7":
      console.log("Goodbye!");
      rl.close();
      return;
    default:
      console.log("Invalid option.\n");
  }

  menu();
}

// Start application
menu();
