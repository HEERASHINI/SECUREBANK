import {
  useEffect,
  useState
} from "react";

import {
  Bell,
  CheckCircle
} from "lucide-react";

import api from "../services/api";


const Notifications = () => {

  const [notifications, setNotifications] =
    useState([]);


  useEffect(() => {

    const load =
      async () => {

        try {

          const response =
            await api.get(
              "/notifications"
            );

          setNotifications(
            response.data
          );

        } catch (error) {

          console.error(error);

        }

      };


    load();

  }, []);


  return (
    <div>

      <div className="page-header">

        <div>

          <h1>
            Notifications
          </h1>

          <p>
            Important updates from
            SecureBank.
          </p>

        </div>

      </div>


      <div className="panel">

        {notifications.length === 0 ? (

          <div
            style={{
              textAlign: "center",
              padding: "50px"
            }}
          >

            <Bell
              size={40}
              color="#94a3b8"
            />

            <h3
              style={{
                marginTop: "15px"
              }}
            >
              No notifications
            </h3>

            <p
              style={{
                color: "#64748b",
                marginTop: "6px"
              }}
            >
              You're all caught up.
            </p>

          </div>

        ) : (

          notifications.map(
            notification => (

              <div
                key={
                  notification._id
                }
                style={{
                  display:
                    "flex",
                  gap: "15px",
                  padding:
                    "18px 0",
                  borderBottom:
                    "1px solid #e2e8f0"
                }}
              >

                <div className="stat-icon">
                  <CheckCircle
                    size={19}
                  />
                </div>


                <div>

                  <strong>
                    {
                      notification.title
                    }
                  </strong>

                  <p
                    style={{
                      color:
                        "#64748b",
                      fontSize:
                        "13px",
                      marginTop:
                        "5px"
                    }}
                  >
                    {
                      notification.message
                    }
                  </p>

                </div>

              </div>

            )
          )

        )}

      </div>

    </div>
  );
};


export default Notifications;