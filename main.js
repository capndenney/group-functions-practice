function greeting(username, userRole) {
    return `Name: ${username}, Role: ${userRole}`;
}

console.log(greeting('Alexis', 'Student'));

function calculateCosts(numberOfAttendees, costPerAttendee) {
    let total = numberOfAttendees * costPerAttendee;
    if (numberOfAttendees > 100) {
        total  *= 0.9;
    }

    return total;
}

console.log('Task Two: ')
console.log(calculateCosts(120,25));

function emailValidator(email) 
{
    return email.includes("@") 
    && email.includes(".") 
    && !email.includes(" ") 
    && email.lastIndexOf(".") > email.indexOf("@")
}

console.log('Task Three: ')
console.log(emailValidator("mike.denney@cooldude.gg"))

//Comments below are from my writing along while we work through as a group

// function attendeeBadge(name, role) {
//     console.log(`
//         Name: ${name}, Role: ${role}`);
// }

// attendeeBadge("Mike","Student");

// function findProduct(num1,num2) {
//     let product = num1 * num2;
//     if(num1 >= 100) {
//         product *= 0.9;
//     } 
//     return product;
// }

// console.log(findProduct(12,10));
// console.log(findProduct(102,8));

// function validateEmail(emailAddress) {
//     if (emailAddress.includes("@") && emailAddress.includes(".") && !emailAddress.includes(" ")) {
//         console.log(`Valid Email Address!`);
//     } else {
//         console.log(`Email address not valid`);
//     }
// }

// validateEmail("mike.denney@gmail.com");
// validateEmail("mike has an email");
// validateEmail("mikehasanemail");