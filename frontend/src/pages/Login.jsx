import {
  useState
} from "react";

import {
  Link,
  useNavigate
} from "react-router-dom";

import {
  ShieldCheck,
  LockKeyhole,
  ArrowRight
} from "lucide-react";

import {
  motion
} from "framer-motion";

import {
  useAuth
} from "../context/AuthContext";


const Login = () => {

  const navigate =
    useNavigate();

  const { login } =
    useAuth();


  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [error, setError] =
    useState("");

  const [loading, setLoading] =
    useState(false);


  const submit =
    async e => {

      e.preventDefault();

      setError("");
      setLoading(true);


      try {

        const data =
          await login(
            email,
            password
          );


        navigate(
          data.user.role === "admin"
            ? "/admin"
            : "/dashboard"
        );

      } catch (err) {

        setError(
          err.response?.data?.message ||
          "Invalid email or password"
        );

      } finally {

        setLoading(false);

      }

    };


  return (
    <div className="auth-page">

      <div className="auth-visual">

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "50px"
          }}
        >

          <div className="brand-icon">
            <ShieldCheck size={23} />
          </div>

          <h2>
            SecureBank
          </h2>

        </div>


        <h1>
          Banking made
          <br />
          simple & secure.
        </h1>


        <p>
          Manage your money,
          transfer funds, track
          transactions and stay
          in control of your
          financial life — all from
          one secure platform.
        </p>


        <div className="auth-feature">

          <div className="auth-feature-icon">
            <LockKeyhole size={20} />
          </div>

          <div>

            <strong>
              Bank-grade security
            </strong>

            <p
              style={{
                margin: "5px 0 0",
                fontSize: "12px"
              }}
            >
              Your account is protected
              with modern security.
            </p>

          </div>

        </div>

      </div>


      <div className="auth-form-side">

        <motion.div
          className="auth-form"
          initial={{
            opacity: 0,
            y: 15
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
        >

          <div className="auth-logo">

            <h2>
              Welcome back 👋
            </h2>

          </div>


          <h1>
            Sign in
          </h1>

          <p className="auth-form-subtitle">
            Enter your details to
            access your account.
          </p>


          {error && (

            <div
              style={{
                background: "#fee2e2",
                color: "#991b1b",
                padding: "12px",
                borderRadius: "10px",
                marginBottom: "18px",
                fontSize: "13px"
              }}
            >
              {error}
            </div>

          )}


          <form
            onSubmit={submit}
          >

            <div className="form-group">

              <label>
                Email Address
              </label>

              <input
                className="form-input"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={e =>
                  setEmail(
                    e.target.value
                  )
                }
                required
              />

            </div>


            <div className="form-group">

              <label>
                Password
              </label>

              <input
                className="form-input"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={e =>
                  setPassword(
                    e.target.value
                  )
                }
                required
              />

            </div>


            <div
              style={{
                textAlign: "right",
                marginBottom: "20px"
              }}
            >

              <Link
                to="/forgot-password"
                style={{
                  color:
                    "#2563eb",
                  fontSize:
                    "12px",
                  fontWeight:
                    "600"
                }}
              >
                Forgot password?
              </Link>

            </div>


            <button
              className="primary-button"
              style={{
                width: "100%"
              }}
              disabled={loading}
            >

              {loading
                ? "Signing in..."
                : (
                  <>
                    Sign In

                    <ArrowRight
                      size={16}
                      style={{
                        verticalAlign:
                          "middle",
                        marginLeft:
                          "6px"
                      }}
                    />

                  </>
                )}

            </button>

          </form>


          <p
            style={{
              textAlign: "center",
              marginTop: "25px",
              fontSize: "13px",
              color: "#64748b"
            }}
          >

            Don't have an account?

            {" "}

            <Link
              to="/register"
              style={{
                color:
                  "#2563eb",
                fontWeight:
                  "600"
              }}
            >
              Create one
            </Link>

          </p>

        </motion.div>

      </div>

    </div>
  );
};


export default Login;