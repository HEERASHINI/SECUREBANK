import {
  Landmark
} from "lucide-react";


const AdminLoans = () => {

  return (
    <div>

      <div className="page-header">

        <div>

          <h1>
            Loan Management
          </h1>

          <p>
            Review and manage loan
            applications.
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

          <Landmark
            size={40}
            color="#94a3b8"
          />

          <h3
            style={{
              marginTop: "15px"
            }}
          >
            Loan Applications
          </h3>

          <p
            style={{
              color: "#64748b",
              marginTop: "7px"
            }}
          >
            Connect this page to
            your loan management
            APIs.
          </p>

        </div>

      </div>

    </div>
  );
};


export default AdminLoans;