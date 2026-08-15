import {
  NavLink
} from "react-router-dom";

import {
  LayoutDashboard,
  Send,
  ArrowDownToLine,
  ArrowUpFromLine,
  Receipt,
  CreditCard,
  Landmark,
  Bell,
  User,
  Settings,
  LogOut,
  ShieldCheck
} from "lucide-react";

import { useAuth } from "../context/AuthContext";


const Sidebar = () => {

  const { user, logout } =
    useAuth();


  const linkClass = ({ isActive }) =>
    `nav-link ${isActive ? "active" : ""}`;


  return (
    <aside className="sidebar">

      <div className="brand">

        <div className="brand-icon">
          <ShieldCheck size={23} />
        </div>

        <h1>
          Secure<span>Bank</span>
        </h1>

      </div>


      <div className="nav-section">

        <div className="nav-label">
          Banking
        </div>


        <NavLink
          to="/dashboard"
          className={linkClass}
        >
          <LayoutDashboard size={18} />
          Dashboard
        </NavLink>


        <NavLink
          to="/transfer"
          className={linkClass}
        >
          <Send size={18} />
          Transfer
        </NavLink>


        <NavLink
          to="/deposit"
          className={linkClass}
        >
          <ArrowDownToLine size={18} />
          Deposit
        </NavLink>


        <NavLink
          to="/withdraw"
          className={linkClass}
        >
          <ArrowUpFromLine size={18} />
          Withdraw
        </NavLink>


        <NavLink
          to="/transactions"
          className={linkClass}
        >
          <Receipt size={18} />
          Transactions
        </NavLink>


        <NavLink
          to="/cards"
          className={linkClass}
        >
          <CreditCard size={18} />
          My Cards
        </NavLink>


        <NavLink
          to="/loans"
          className={linkClass}
        >
          <Landmark size={18} />
          Loans
        </NavLink>

      </div>


      <div className="nav-section">

        <div className="nav-label">
          Personal
        </div>


        <NavLink
          to="/notifications"
          className={linkClass}
        >
          <Bell size={18} />
          Notifications
        </NavLink>


        <NavLink
          to="/profile"
          className={linkClass}
        >
          <User size={18} />
          Profile
        </NavLink>


        <NavLink
          to="/settings"
          className={linkClass}
        >
          <Settings size={18} />
          Settings
        </NavLink>

      </div>


      <div className="sidebar-bottom">

        <div className="nav-link">
          <User size={18} />

          <div>
            <strong>
              {user?.name || "Customer"}
            </strong>
          </div>
        </div>


        <button
          className="nav-link"
          style={{
            border: "none",
            background: "transparent",
            width: "100%",
            textAlign: "left"
          }}
          onClick={logout}
        >
          <LogOut size={18} />
          Logout
        </button>

      </div>

    </aside>
  );
};


export default Sidebar;