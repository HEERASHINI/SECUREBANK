import {
  ShieldCheck,
  Bell,
  Lock,
  ChevronDown,
  ChevronUp,
  CheckCircle,
  AlertCircle,
  KeyRound,
  Eye,
  EyeOff
} from "lucide-react";

import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";


const Settings = () => {

  const { user } = useAuth();

  // ---------------------------------------
  // PANEL STATES
  // ---------------------------------------

  const [securityOpen, setSecurityOpen] =
    useState(false);

  const [notificationsOpen, setNotificationsOpen] =
    useState(false);

  const [privacyOpen, setPrivacyOpen] =
    useState(false);


  // ---------------------------------------
  // PASSWORD RESET STATES
  // ---------------------------------------

  const [resetEmail, setResetEmail] =
    useState("");

  const [resetLoading, setResetLoading] =
    useState(false);

  const [resetMessage, setResetMessage] =
    useState("");

  const [resetError, setResetError] =
    useState("");


  // ---------------------------------------
  // NOTIFICATION SETTINGS
  // ---------------------------------------

  const [transactionAlerts, setTransactionAlerts] =
    useState(true);

  const [securityAlerts, setSecurityAlerts] =
    useState(true);


  // ---------------------------------------
  // PRIVACY SETTINGS
  // ---------------------------------------

  const [profileVisibility, setProfileVisibility] =
    useState(true);

  const [transactionVisibility, setTransactionVisibility] =
    useState(false);


  // ---------------------------------------
  // LOAD SAVED SETTINGS
  // ---------------------------------------

  useEffect(() => {

    const savedNotifications =
      localStorage.getItem(
        "securebank_notifications"
      );

    const savedPrivacy =
      localStorage.getItem(
        "securebank_privacy"
      );


    if (savedNotifications) {

      try {

        const parsed =
          JSON.parse(
            savedNotifications
          );

        setTransactionAlerts(
          parsed.transactionAlerts ?? true
        );

        setSecurityAlerts(
          parsed.securityAlerts ?? true
        );

      } catch {

        console.log(
          "Unable to load notification settings"
        );

      }

    }


    if (savedPrivacy) {

      try {

        const parsed =
          JSON.parse(
            savedPrivacy
          );

        setProfileVisibility(
          parsed.profileVisibility ?? true
        );

        setTransactionVisibility(
          parsed.transactionVisibility ?? false
        );

      } catch {

        console.log(
          "Unable to load privacy settings"
        );

      }

    }

  }, []);


  // ---------------------------------------
  // SAVE NOTIFICATION SETTINGS
  // ---------------------------------------

  useEffect(() => {

    localStorage.setItem(
      "securebank_notifications",
      JSON.stringify({
        transactionAlerts,
        securityAlerts
      })
    );

  }, [
    transactionAlerts,
    securityAlerts
  ]);


  // ---------------------------------------
  // SAVE PRIVACY SETTINGS
  // ---------------------------------------

  useEffect(() => {

    localStorage.setItem(
      "securebank_privacy",
      JSON.stringify({
        profileVisibility,
        transactionVisibility
      })
    );

  }, [
    profileVisibility,
    transactionVisibility
  ]);


  // ---------------------------------------
  // PASSWORD RESET
  // ---------------------------------------

  const handlePasswordReset = async () => {

    setResetMessage("");
    setResetError("");


    if (!resetEmail.trim()) {

      setResetError(
        "Please enter your registered email address."
      );

      return;
    }


    setResetLoading(true);


    try {

      const response =
        await api.post(
          "/auth/forgot-password",
          {
            email:
              resetEmail.trim()
          }
        );


      setResetMessage(
        response.data?.message ||
        "Password reset instructions have been sent to your email."
      );


      setResetEmail("");

    } catch (error) {

      setResetError(
        error.response?.data?.message ||
        "Unable to send password reset request. Please try again."
      );

    } finally {

      setResetLoading(false);

    }

  };


  // ---------------------------------------
  // USE LOGGED-IN USER EMAIL
  // ---------------------------------------

  useEffect(() => {

    if (user?.email) {

      setResetEmail(
        user.email
      );

    }

  }, [user]);


  // ---------------------------------------
  // TOGGLE COMPONENT
  // ---------------------------------------

  const Toggle = ({
    checked,
    onChange
  }) => {

    return (

      <button
        type="button"
        onClick={() =>
          onChange(!checked)
        }
        aria-pressed={checked}
        style={{
          width: "48px",
          height: "26px",
          borderRadius: "20px",
          border: "none",
          cursor: "pointer",
          padding: "3px",
          background:
            checked
              ? "#2563eb"
              : "#cbd5e1",
          transition:
            "all 0.2s ease",
          display: "flex",
          alignItems: "center",
          justifyContent:
            checked
              ? "flex-end"
              : "flex-start"
        }}
      >

        <span
          style={{
            width: "20px",
            height: "20px",
            borderRadius: "50%",
            background: "#ffffff",
            display: "block",
            boxShadow:
              "0 1px 3px rgba(0,0,0,0.2)"
          }}
        />

      </button>

    );

  };


  // ---------------------------------------
  // MAIN UI
  // ---------------------------------------

  return (

    <div>

      <div className="page-header">

        <div>

          <h1>
            Settings
          </h1>

          <p>
            Manage your SecureBank
            preferences.
          </p>

        </div>

      </div>


      <div
        style={{
          display: "grid",
          gap: "15px",
          maxWidth: "800px"
        }}
      >


        {/* =====================================
            SECURITY
        ====================================== */}

        <div className="panel">

          <div
            style={{
              display: "flex",
              gap: "15px",
              alignItems: "center",
              justifyContent:
                "space-between",
              cursor: "pointer"
            }}
            onClick={() =>
              setSecurityOpen(
                !securityOpen
              )
            }
          >

            <div
              style={{
                display: "flex",
                gap: "15px",
                alignItems: "center"
              }}
            >

              <div className="stat-icon">

                <ShieldCheck
                  size={20}
                />

              </div>

              <div>

                <h3>
                  Security
                </h3>

                <p
                  style={{
                    color: "#64748b",
                    fontSize: "13px",
                    marginTop: "5px"
                  }}
                >
                  Manage your password
                  and security options.
                </p>

              </div>

            </div>


            {securityOpen
              ? <ChevronUp size={20} />
              : <ChevronDown size={20} />
            }

          </div>


          {securityOpen && (

            <div
              style={{
                marginTop: "20px",
                paddingTop: "20px",
                borderTop:
                  "1px solid #e2e8f0"
              }}
            >

              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  alignItems: "flex-start"
                }}
              >

                <KeyRound
                  size={20}
                />

                <div>

                  <h4>
                    Reset Password
                  </h4>

                  <p
                    style={{
                      color:
                        "#64748b",
                      fontSize:
                        "13px",
                      marginTop:
                        "5px",
                      lineHeight:
                        1.6
                    }}
                  >
                    We will send a secure
                    password reset link to
                    your registered email.
                  </p>

                </div>

              </div>


              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  marginTop: "15px",
                  flexWrap: "wrap"
                }}
              >

                <input
                  type="email"
                  value={resetEmail}
                  onChange={(e) =>
                    setResetEmail(
                      e.target.value
                    )
                  }
                  placeholder="Registered email"
                  style={{
                    flex: 1,
                    minWidth: "220px",
                    padding: "11px 13px",
                    border:
                      "1px solid #cbd5e1",
                    borderRadius: "8px",
                    outline: "none"
                  }}
                />


                <button
                  type="button"
                  className="primary-button"
                  onClick={
                    handlePasswordReset
                  }
                  disabled={
                    resetLoading
                  }
                >

                  {resetLoading
                    ? "Sending..."
                    : "Send Reset Link"
                  }

                </button>

              </div>


              {resetMessage && (

                <div
                  style={{
                    marginTop: "15px",
                    padding: "10px 12px",
                    borderRadius: "8px",
                    background:
                      "#ecfdf5",
                    color:
                      "#047857",
                    display: "flex",
                    gap: "8px",
                    alignItems:
                      "center",
                    fontSize: "13px"
                  }}
                >

                  <CheckCircle
                    size={17}
                  />

                  {resetMessage}

                </div>

              )}


              {resetError && (

                <div
                  style={{
                    marginTop: "15px",
                    padding: "10px 12px",
                    borderRadius: "8px",
                    background:
                      "#fef2f2",
                    color:
                      "#dc2626",
                    display: "flex",
                    gap: "8px",
                    alignItems:
                      "center",
                    fontSize: "13px"
                  }}
                >

                  <AlertCircle
                    size={17}
                  />

                  {resetError}

                </div>

              )}

            </div>

          )}

        </div>


        {/* =====================================
            NOTIFICATIONS
        ====================================== */}

        <div className="panel">

          <div
            style={{
              display: "flex",
              gap: "15px",
              alignItems: "center",
              justifyContent:
                "space-between",
              cursor: "pointer"
            }}
            onClick={() =>
              setNotificationsOpen(
                !notificationsOpen
              )
            }
          >

            <div
              style={{
                display: "flex",
                gap: "15px",
                alignItems: "center"
              }}
            >

              <div className="stat-icon">

                <Bell size={20} />

              </div>

              <div>

                <h3>
                  Notifications
                </h3>

                <p
                  style={{
                    color: "#64748b",
                    fontSize: "13px",
                    marginTop: "5px"
                  }}
                >
                  Control transaction
                  and security alerts.
                </p>

              </div>

            </div>


            {notificationsOpen
              ? <ChevronUp size={20} />
              : <ChevronDown size={20} />
            }

          </div>


          {notificationsOpen && (

            <div
              style={{
                marginTop: "20px",
                paddingTop: "20px",
                borderTop:
                  "1px solid #e2e8f0"
              }}
            >

              {/* Transaction alerts */}

              <div
                style={{
                  display: "flex",
                  justifyContent:
                    "space-between",
                  alignItems: "center",
                  gap: "20px",
                  padding:
                    "12px 0"
                }}
              >

                <div>

                  <h4>
                    Transaction Alerts
                  </h4>

                  <p
                    style={{
                      color:
                        "#64748b",
                      fontSize:
                        "12px",
                      marginTop:
                        "4px"
                    }}
                  >
                    Receive notifications
                    when transactions occur.
                  </p>

                </div>


                <Toggle
                  checked={
                    transactionAlerts
                  }
                  onChange={
                    setTransactionAlerts
                  }
                />

              </div>


              {/* Security alerts */}

              <div
                style={{
                  display: "flex",
                  justifyContent:
                    "space-between",
                  alignItems: "center",
                  gap: "20px",
                  padding:
                    "12px 0"
                }}
              >

                <div>

                  <h4>
                    Security Alerts
                  </h4>

                  <p
                    style={{
                      color:
                        "#64748b",
                      fontSize:
                        "12px",
                      marginTop:
                        "4px"
                    }}
                  >
                    Receive alerts about
                    important security events.
                  </p>

                </div>


                <Toggle
                  checked={
                    securityAlerts
                  }
                  onChange={
                    setSecurityAlerts
                  }
                />

              </div>


              <div
                style={{
                  marginTop: "10px",
                  padding: "10px 12px",
                  background:
                    "#f8fafc",
                  borderRadius: "8px",
                  fontSize: "12px",
                  color:
                    "#64748b"
                }}
              >

                Notification preferences
                are automatically saved.

              </div>

            </div>

          )}

        </div>


        {/* =====================================
            PRIVACY
        ====================================== */}

        <div className="panel">

          <div
            style={{
              display: "flex",
              gap: "15px",
              alignItems: "center",
              justifyContent:
                "space-between",
              cursor: "pointer"
            }}
            onClick={() =>
              setPrivacyOpen(
                !privacyOpen
              )
            }
          >

            <div
              style={{
                display: "flex",
                gap: "15px",
                alignItems: "center"
              }}
            >

              <div className="stat-icon">

                <Lock size={20} />

              </div>

              <div>

                <h3>
                  Privacy
                </h3>

                <p
                  style={{
                    color: "#64748b",
                    fontSize: "13px",
                    marginTop: "5px"
                  }}
                >
                  Manage your privacy
                  preferences.
                </p>

              </div>

            </div>


            {privacyOpen
              ? <ChevronUp size={20} />
              : <ChevronDown size={20} />
            }

          </div>


          {privacyOpen && (

            <div
              style={{
                marginTop: "20px",
                paddingTop: "20px",
                borderTop:
                  "1px solid #e2e8f0"
              }}
            >

              {/* Profile visibility */}

              <div
                style={{
                  display: "flex",
                  justifyContent:
                    "space-between",
                  alignItems: "center",
                  gap: "20px",
                  padding:
                    "12px 0"
                }}
              >

                <div
                  style={{
                    display: "flex",
                    gap: "10px",
                    alignItems:
                      "flex-start"
                  }}
                >

                  {profileVisibility
                    ? <Eye size={20} />
                    : <EyeOff size={20} />
                  }

                  <div>

                    <h4>
                      Profile Visibility
                    </h4>

                    <p
                      style={{
                        color:
                          "#64748b",
                        fontSize:
                          "12px",
                        marginTop:
                          "4px"
                      }}
                    >
                      Allow your basic
                      profile information
                      to be displayed.
                    </p>

                  </div>

                </div>


                <Toggle
                  checked={
                    profileVisibility
                  }
                  onChange={
                    setProfileVisibility
                  }
                />

              </div>


              {/* Transaction visibility */}

              <div
                style={{
                  display: "flex",
                  justifyContent:
                    "space-between",
                  alignItems: "center",
                  gap: "20px",
                  padding:
                    "12px 0"
                }}
              >

                <div
                  style={{
                    display: "flex",
                    gap: "10px",
                    alignItems:
                      "flex-start"
                  }}
                >

                  <Lock size={20} />

                  <div>

                    <h4>
                      Transaction Privacy
                    </h4>

                    <p
                      style={{
                        color:
                          "#64748b",
                        fontSize:
                          "12px",
                        marginTop:
                          "4px"
                      }}
                    >
                      Keep your transaction
                      history private.
                    </p>

                  </div>

                </div>


                <Toggle
                  checked={
                    transactionVisibility
                  }
                  onChange={
                    setTransactionVisibility
                  }
                />

              </div>


              <div
                style={{
                  marginTop: "10px",
                  padding: "10px 12px",
                  background:
                    "#f8fafc",
                  borderRadius: "8px",
                  fontSize: "12px",
                  color:
                    "#64748b"
                }}
              >

                Privacy preferences
                are automatically saved
                on this device.

              </div>

            </div>

          )}

        </div>

      </div>

    </div>
  );
};


export default Settings;