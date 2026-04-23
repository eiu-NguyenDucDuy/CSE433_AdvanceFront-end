var users = [
    { id: 1, username: "Adam", email: "adam@gmail.com", role: "admin" },
    { id: 2, username: "Billy", email: "billy@gmail.com", role: "user" },
    { id: 3, username: "Catherine", email: "catherine@gmail.com", role: "user" },
];
function logUsersInfo(userList) {
    console.log("User Information:");
    userList.forEach(function (user) {
        console.log("ID: ".concat(user.id, " | Username: ").concat(user.username, " | Email: ").concat(user.email, " | Role: ").concat(user.role));
    });
}
logUsersInfo(users);
