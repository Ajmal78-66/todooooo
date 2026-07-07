import { useEffect } from "react";
import api from "../../lib/api";

const Admin = () => {
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await api.get("/user");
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
