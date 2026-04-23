interface User {
  id: number;
  username: string;
  email: string;
  role: "admin" | "user";
}

const users: User[] = [
  { id: 1, username: "Adam", email: "adam@gmail.com", role: "admin" },
  { id: 2, username: "Billy", email: "billy@gmail.com", role: "user" },
  { id: 3, username: "Catherine", email: "catherine@gmail.com", role: "user" },
];

function logUsersInfo(userList: User[]): void {
  console.log("User Information:");
  userList.forEach((user) => {
    console.log(
      `ID: ${user.id} | Username: ${user.username} | Email: ${user.email} | Role: ${user.role}`
    );
  });
}

logUsersInfo(users);
