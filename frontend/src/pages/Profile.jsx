import {
  useAuth
} from "../context/AuthContext";

import {
  User
} from "lucide-react";


const Profile = () => {

  const { user } =
    useAuth();


  return (
    <div>

      <div className="page-header">

        <div>

          <h1>
            My Profile
          </h1>

          <p>
            View your account
            information.
          </p>

        </div>

      </div>


      <div className="form-card">

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "15px",
            marginBottom: "28px"
          }}
        >

          <div
            className="avatar"
            style={{
              width: "60px",
              height: "60px"
            }}
          >
            {user?.name
              ?.charAt(0)
              ?.toUpperCase()}
          </div>


          <div>

            <h3>
              {user?.name}
            </h3>

            <p
              style={{
                color: "#64748b",
                fontSize: "13px"
              }}
            >
              {user?.role}
            </p>

          </div>

        </div>


        <div className="form-group">

          <label>
            Full Name
          </label>

          <input
            className="form-input"
            value={
              user?.name || ""
            }
            readOnly
          />

        </div>


        <div className="form-group">

          <label>
            Email
          </label>

          <input
            className="form-input"
            value={
              user?.email || ""
            }
            readOnly
          />

        </div>


        <div className="form-group">

          <label>
            Phone
          </label>

          <input
            className="form-input"
            value={
              user?.phone || ""
            }
            readOnly
          />

        </div>

      </div>

    </div>
  );
};


export default Profile;