import {
  Outlet,
  useLocation
} from "react-router-dom";

import Sidebar
  from "./Sidebar";

import Topbar
  from "./Topbar";


const Layout = () => {

  const location =
    useLocation();


  const titles = {

    "/dashboard": [
      "Dashboard",
      "Here's your financial overview"
    ],

    "/transfer": [
      "Transfer Money",
      "Send money securely"
    ],

    "/deposit": [
      "Deposit",
      "Add money to your account"
    ],

    "/withdraw": [
      "Withdraw",
      "Withdraw money securely"
    ],

    "/transactions": [
      "Transactions",
      "Review your banking activity"
    ],

    "/cards": [
      "My Cards",
      "Manage your debit cards"
    ],

    "/loans": [
      "Loans",
      "Manage your loans"
    ],

    "/notifications": [
      "Notifications",
      "Stay updated with your account"
    ],

    "/profile": [
      "Profile",
      "Manage your personal information"
    ],

    "/settings": [
      "Settings",
      "Manage your preferences"
    ]

  };


  const [
    title,
    subtitle
  ] =
    titles[location.pathname] ||
    [
      "SecureBank",
      "Online Banking"
    ];


  return (
    <div className="app-layout">

      <Sidebar />

      <div className="main-wrapper">

        <Topbar
          title={title}
          subtitle={subtitle}
        />

        <main className="page-content">

          <Outlet />

        </main>

      </div>

    </div>
  );
};


export default Layout;