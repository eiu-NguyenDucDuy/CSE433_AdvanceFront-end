function UserList(props) {
    console.log(props.title);
    props.users.forEach(function (user) {
        console.log("ID: ".concat(user.id, " - Username: ").concat(user.username, " (").concat(user.role, ")"));
    });
}
var mockUsers = [
    { id: 1, username: "Aka", email: "aka@example.com", role: "admin" },
    { id: 2, username: "Baka", email: "baka@example.com", role: "user" },
    { id: 3, username: "Caka", email: "caka@example.com", role: "user" }
];
UserList({
    title: "User List:",
    users: mockUsers
});
