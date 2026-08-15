import {
  Users
} from "lucide-react";


const AdminUsers = () => {

  return (
    <div>

      <div className="page-header">

        <div>

          <h1>
            Customers
          </h1>

          <p>
            Manage SecureBank
            customers.
          </p>

        </div>

      </div>


      <div className="panel">

        <div
          style={{
            textAlign: "center",
            padding: "50px"
          }}
        >

          <Users
            size={40}
            color="#94a3b8"
          />

          <h3
            style={{
              marginTop: "15px"
            }}
          >
            Customer Management
          </h3>

          <p
            style={{
              color: "#64748b",
              marginTop: "7px"
            }}
          >
            Connect this page to
            your admin user API.
          </p>

        </div>

      </div>

    </div>
  );
};


export default AdminUsers;