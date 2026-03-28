// Data Access Tier - logic related to the data access tier

// Stores order information in localStorage under a given ID
function processInfo(id, name, phone, orderTime, orderDate, vegetables, bread, cheese, amount, note) {
	var dbString = stringify(id, name, phone, orderTime, orderDate, vegetables, bread, cheese, amount, note); // Convert data to a single string
	localStorage.setItem(id, dbString); // Save the string in localStorage using the ID as the key
}

// Converts all order parameters into a single formatted string
function stringify(id, name, phone, orderTime, orderDate, vegetables, bread, cheese, amount, note) {
	var nameStr = 'name: ' + name; // Create name field
	var phoneStr = 'phone: ' + phone; // Create phone field
	var timeStr = 'time: ' + orderTime; // Create order time field
	var dateStr = 'date: ' + orderDate; // Create order date field
	var vegetableStr = 'vegetables: ' + vegetables; // Create vegetables field
	var breadStr = 'bread: ' + bread; // Create bread field
	var cheeseStr = 'cheese: ' + cheese; // Create cheese field
	var amountStr = 'amount: ' + amount; // Create amount field
	var notesStr = 'notes: ' + note; // Create notes field
	var dbStr = '{' + nameStr + ',' + phoneStr + ',' + timeStr + ',' + dateStr + ',' + vegetableStr + ',' + breadStr + ',' + cheeseStr + ',' + amountStr + ',' + notesStr + '}'; // Combine all fields into one string
	return dbStr;	// Return the final string
}

// Retrieves all stored orders from localStorage and converts them into an array of arrays
function getOrdersDb(){
	var orders = [];	// Create an empty array to hold all orders (rows: orders, columns: data fields)
	for (var i = 0; i < localStorage.length; i++) { // Loop through all items in localStorage
		var orderId = localStorage.key(i); // Get the key (ID) at index i
		var orderInfo = localStorage.getItem(orderId); // Get the associated string data
		var tmpOrder = []; // Temporary array for a single order

		tmpOrder[0] = orderId; // Save ID
		tmpOrder[1] = getName(orderInfo); // Extract name
		tmpOrder[2] = getPhone(orderInfo); // Extract phone
		tmpOrder[3] = getTime(orderInfo); // Extract time
		tmpOrder[4] = getDate(orderInfo); // Extract date
		tmpOrder[5] = getVegetable(orderInfo); // Extract vegetables
		tmpOrder[6] = getBread(orderInfo); // Extract bread
		tmpOrder[7] = getCheese(orderInfo); // Extract cheese
		tmpOrder[8] = getAmount(orderInfo); // Extract amount
		tmpOrder[9] = getNotes(orderInfo); // Extract notes

		orders[i] = tmpOrder; // Save the full order to the array
	}
	return orders; // Return all orders
}

// Extracts the 'name' field from the stored string
function getName(orderInfo) {
	var nameIndex = orderInfo.indexOf('name')+6; // Find start index after 'name: '
	var endNameIndex = orderInfo.indexOf('phone')-1; // Find end index before 'phone'
	return 	orderInfo.substring(nameIndex, endNameIndex); // Extract and return name
}

// Extracts the 'phone' field from the stored string
function getPhone(orderInfo) {
	var lastNameIndex = orderInfo.indexOf('phone')+7; // Find start index after 'phone: '
	var endLastNameIndex = orderInfo.indexOf('time')-1; // Find end index before 'time'
	return 	orderInfo.substring(lastNameIndex, endLastNameIndex); // Extract and return phone
}

// Extracts the 'time' field from the stored string
function getTime(orderInfo) {
	var addrIndex = orderInfo.indexOf('time')+6; // Find start index after 'time: '
	var endAddrIndex = orderInfo.indexOf('date')-1; // Find end index before 'date'
	return 	orderInfo.substring(addrIndex, endAddrIndex); // Extract and return time
}

// Extracts the 'date' field from the stored string
function getDate(orderInfo) {
	var langIndex = orderInfo.indexOf('date')+6; // Find start index after 'date: '
	var endLangIndex = orderInfo.indexOf('vegetables')-1; // Find end index before 'vegetables'
	return 	orderInfo.substring(langIndex, endLangIndex); // Extract and return date
}

// Extracts the 'vegetables' field from the stored string
function getVegetable(orderInfo) {
	var langIndex = orderInfo.indexOf('vegetables')+12; // Find start index after 'vegetables: '
	var endLangIndex = orderInfo.indexOf('bread')-1; // Find end index before 'bread'
	return 	orderInfo.substring(langIndex, endLangIndex); // Extract and return vegetables
}

// Extracts the 'bread' field from the stored string
function getBread(orderInfo) {
	var langIndex = orderInfo.indexOf('bread')+7; // Find start index after 'bread: '
	var endLangIndex = orderInfo.indexOf('cheese')-1; // Find end index before 'cheese'
	return 	orderInfo.substring(langIndex, endLangIndex); // Extract and return bread
}

// Extracts the 'cheese' field from the stored string
function getCheese(orderInfo) {
	var langIndex = orderInfo.indexOf('cheese')+8; // Find start index after 'cheese: '
	var endLangIndex = orderInfo.indexOf('amount')-1; // Find end index before 'amount'
	return 	orderInfo.substring(langIndex, endLangIndex); // Extract and return cheese
}

// Extracts the 'amount' field from the stored string
function getAmount(orderInfo) {
	var langIndex = orderInfo.indexOf('amount')+8; // Find start index after 'amount: '
	var endLangIndex = orderInfo.indexOf('notes')-1; // Find end index before 'notes'
	return 	orderInfo.substring(langIndex, endLangIndex); // Extract and return amount
}

// Extracts the 'notes' field from the stored string
function getNotes(orderInfo) {
	var knowIndex = orderInfo.indexOf('notes')+7; // Find start index after 'notes: '
	var endKnowIndex = orderInfo.indexOf('}'); // Find end index at closing bracket
	return 	orderInfo.substring(knowIndex, endKnowIndex); // Extract and return notes
}

// Removes an order from localStorage using its ID
function removeIdFromDb(id) {
	localStorage.removeItem(id); // Remove the item from localStorage
}