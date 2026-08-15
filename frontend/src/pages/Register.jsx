import {
  useState
} from "react";

import {
  Link,
  useNavigate
} from "react-router-dom";

import {
  ShieldCheck
} from "lucide-react";

import {
  motion
} from "framer-motion";

import {
  useAuth
} from "../context/AuthContext";


const Register = () => {

  const navigate =
    useNavigate();

  const { register } =
    useAuth();


  const [form, setForm] =
    useState({
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: ""
    });


  const [error, setError] =
    useState("");

  const [loading, setLoading] =
    useState(false);


  const change = e => {

    setForm({
      ...form,
      [e.target.name]:
        e.target.value
    });

  };


  const submit = async e => {

    e.preventDefault();

    setError("");


    if (
      form.password !==
      form.confirmPassword
    ) {

      setError(
        "Passwords do not match"
      );

      return;

    }


    setLoading(true);


    try {

      const {
        confirmPassword,
        ...data
      } = form;


      await register(data);


      navigate("/login");

    } catch (err) {

      setError(
        err.response?.data?.message ||
        "Registration failed"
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
          Start your smarter
          <br />
          banking journey.
        </h1>


        <p>
          Open your SecureBank
          account and experience
          convenient digital banking
          designed around you.
        </p>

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

          <h1>
            Create account
          </h1>

          <p className="auth-form-subtitle">
            Join SecureBank today.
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
                Full Name
              </label>

              <input
                className="form-input"
                name="name"
                placeholder="Your full name"
                value={form.name}
                onChange={change}
                required
              />

            </div>


            <div className="form-group">

              <label>
                Email
              </label>

              <input
                className="form-input"
                type="email"
                name="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={change}
                required
              />

            </div>


            <div className="form-group">

              <label>
                Phone
              </label>

              <input
                className="form-input"
                name="phone"
                placeholder="Phone number"
                value={form.phone}
                onChange={change}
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
                name="password"
                placeholder="Create password"
                value={form.password}
                onChange={change}
                required
              />

            </div>


            <div className="form-group">

              <label>
                Confirm Password
              </label>

              <input
                className="form-input"
                type="password"
                name="confirmPassword"
                placeholder="Confirm password"
                value={
                  form.confirmPassword
                }
                onChange={change}
                required
              />

            </div>


            <button
              className="primary-button"
              style={{
                width: "100%"
              }}
              disabled={loading}
            >
              {loading
                ? "Creating account..."
                : "Create Account"}
            </button>

          </form>


          <p
            style={{
              textAlign: "center",
              marginTop: "22px",
              fontSize: "13px",
              color: "#64748b"
            }}
          >

            Already have an account?

            {" "}

            <Link
              to="/login"
              style={{
                color:
                  "#2563eb",
                fontWeight:
                  "600"
              }}
            >
              Sign in
            </Link>

          </p>

        </motion.div>

      </div>

    </div>
  );
};


export default Register;