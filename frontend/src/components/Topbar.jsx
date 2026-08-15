import {
  Bell
} from "lucide-react";

import {
  Link
} from "react-router-dom";

import {
  useAuth
} from "../context/AuthContext";


const Topbar = ({
  title,
  subtitle
}) => {

  const { user } =
    useAuth();


  const initial =
    user?.name
      ?.charAt(0)
      ?.toUpperCase() || "U";


  return (
    <header className="topbar">

      <div className="topbar-left">

        <h2>
          {title}
        </h2>

        <p>
          {subtitle}
        </p>

      </div>


      <div className="topbar-right">

        <Link
          to="/notifications"
          className="icon-button"
        >
          <Bell size={18} />
        </Link>


        <Link
          to="/profile"
          className="profile-mini"
        >

          <div className="avatar">
            {initial}
          </div>

          <div>

            <strong>
              {user?.name || "User"}
            </strong>

            <span>
              {user?.role || "Customer"}
            </span>

          </div>

        </Link>

      </div>

    </header>
  );
};


export default Topbar;