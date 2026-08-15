import {
  Users,
  Wallet,
  CreditCard,
  Landmark
} from "lucide-react";

import StatCard
  from "../components/StatCard";


const AdminDashboard = () => {

  return (
    <div>

      <div className="page-header">

        <div>

          <h1>
            Admin Dashboard
          </h1>

          <p>
            SecureBank platform
            overview.
          </p>

        </div>

      </div>


      <div className="stats-grid">

        <StatCard
          title="Total Customers"
          value="0"
          change="Registered users"
          icon={Users}
        />

        <StatCard
          title="Total Deposits"
          value="₹0"
          change="Platform deposits"
          icon={Wallet}
        />

        <StatCard
          title="Active Cards"
          value="0"
          change="Issued cards"
          icon={CreditCard}
        />

        <StatCard
          title="Active Loans"
          value="0"
          change="Current loans"
          icon={Landmark}
        />

      </div>


      <div className="panel">

        <h3>
          Platform Overview
        </h3>

        <p
          style={{
            color: "#64748b",
            marginTop: "10px"
          }}
        >
          Connect this dashboard
          to your admin APIs for
          live MongoDB statistics.
        </p>

      </div>

    </div>
  );
};


export default AdminDashboard;