import { useEffect } from "react";
import axios from "axios";

const Admin = () => {

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get("http://localhost:8998/user");
        console.log(res.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div>
      <h1>Admin Page</h1>
    </div>
  );
};

export default Admin;

