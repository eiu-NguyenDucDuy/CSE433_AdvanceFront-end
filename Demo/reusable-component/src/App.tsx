import { CheckList } from "./CheckList";

function App() {
  return (
    <>
      {/* User Management */}
      <CheckList
        data={[
          { id: 1, name: "A", role: "Admin" },
          { id: 2, name: "B", role: "Staff" },
          { id: 3, name: "C", role: "Staff" },
          { id: 4, name: "D", role: "Staff" },
          { id: 5, name: "E", role: "Admin" },
          { id: 6, name: "F", role: "Staff" },
        ]}
        id="id"
        primary="name"
        secondary="role"
        // renderItem={(item) => (
        //   <li key={item.id} className="bg-white p-4 border-b-2">
        //     <div className="text-xl text-slate-800 pb-1">{item.name}</div>
        //     <div className="text-slate-500">{item.role}</div>
        //   </li>
        // )}
        style={{
          width: "300px",
          maxHeight: "300px",
          overflowY: "auto",
        }}
      />

      {/* Contact Management */}
      {/* <CheckList
        data={[
          { id: 3, name: "C", content: "You are my special" },
          { id: 4, name: "D", content: "Run boy run" },
        ]}
        id="id"
        primary="name"
        secondary="content"
      /> */}
    </>
  );
}

export default App;
