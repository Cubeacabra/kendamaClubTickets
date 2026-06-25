let addButton = document.getElementById("addButton");
let wrapper = document.getElementById("inputWrapper");

addButton.addEventListener("click", () => {
	console.log("Running!");

	const newPerson = document.createElement("div");
	newPerson.className = "person";

	const newNameInput = document.createElement("input");
	newNameInput.className = "nameInput";
	newNameInput.placeholder = "Input name here...";
	newNameInput.type = "text";

	const newTicketInput = document.createElement("input");
	newTicketInput.className = "ticketInput";
	newTicketInput.placeholder = "Input tickets here...";
	newTicketInput.type = "number";

	newPerson.append(newNameInput, newTicketInput);

	wrapper.append(newPerson);
});
