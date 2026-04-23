interface User {
  id: number;
  username: string;
  email: string;
  role: "admin" | "user";
}

interface UserListProps {
    title: string;
    users: User[];
}

function UserList(props: UserListProps): void {
    console.log(props.title);
    props.users.forEach((user) => {
        console.log(`ID: ${user.id} - Username: ${user.username} (${user.role})`);
    });
}

const mockUsers: User[] = [
    { id: 1, username: "Aka", email: "aka@example.com", role: "admin" },
    { id: 2, username: "Baka", email: "baka@example.com", role: "user" },
    { id: 3, username: "Caka", email: "caka@example.com", role: "user" }
];

UserList({
    title: "User List:",
    users: mockUsers
})