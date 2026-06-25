let raffleButton = document.getElementById("calcButton");
//let myInput = document.getElementById("test");
raffleButton.addEventListener("click", () => {
	let nameInputs = document.getElementsByClassName("nameInput");
	let ticketInputs = document.getElementsByClassName("ticketInput");

	let ticketBucket = [];

	let currentIndex = 0;
	for (const e of ticketInputs) {
		let currTicketVal = e.value;
		for (let i = 0; i < currTicketVal; i++) {
			ticketBucket.push(nameInputs[currentIndex].value);
		}
		currentIndex++;

		/*console.log(currTicketVal);
		console.log("name inputs size is" + nameInputs.length);
		console.log("the element here is " + nameInputs[currentIndex]);

		console.log("the value here is " + nameInputs[currentIndex].value);*/
	}

	let winningVal = Math.floor(Math.random() * ticketBucket.length);

	for (let i = 0; i < ticketBucket.length; i++) {
		console.log(ticketBucket.at(i));
	}

	console.log(
		"The Winner Is " +
			ticketBucket.at(winningVal) +
			"!   (WinningVal was " +
			winningVal +
			")"
	);

	/*	let totalKids = nameInputs.length();

	let winningVal = Math.floor(Math.random() * totalKids);

	for (const e of nameInputs) {
		if (currentIndex == winningVal) {
		}
	}*/
});
