import {
  useState
} from "react";

import {
  Send,
  ShieldCheck
} from "lucide-react";

import {
  motion
} from "framer-motion";

import api from "../services/api";


const Transfer = () => {

  const [form, setForm] =
    useState({
      receiverAccountNumber: "",
      amount: "",
      description: ""
    });


  const [message, setMessage] =
    useState("");

  const [error, setError] =
    useState("");

  const [loading, setLoading] =
    useState(false);


  const handleChange = e => {

    setForm({
      ...form,
      [e.target.name]:
        e.target.value
    });

  };


  const handleSubmit =
    async e => {

      e.preventDefault();

      setMessage("");
      setError("");
      setLoading(true);


      try {

        const response =
          await api.post(
            "/transactions/transfer",
            {
              receiverAccountNumber:
                form.receiverAccountNumber,

              amount:
                Number(form.amount),

              description:
                form.description
            }
          );


        setMessage(
          response.data.message
        );


        setForm({
          receiverAccountNumber: "",
          amount: "",
          description: ""
        });


      } catch (err) {

        setError(
          err.response?.data?.message ||
          "Transfer failed"
        );

      } finally {

        setLoading(false);

      }

    };


  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 15
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
    >

      <div className="page-header">

        <div>

          <h1>
            Transfer Money
          </h1>

          <p>
            Send money securely to
            another SecureBank account.
          </p>

        </div>

      </div>


      <div className="form-card">

        <div
          style={{
            display: "flex",
            gap: "12px",
            alignItems: "center",
            marginBottom: "25px"
          }}
        >

          <div className="stat-icon">
            <Send size={20} />
          </div>

          <div>

            <h3>
              New Transfer
            </h3>

            <p
              style={{
                color: "#64748b",
                fontSize: "12px",
                marginTop: "4px"
              }}
            >
              Transfers are processed
              securely.
            </p>

          </div>

        </div>


        {message && (

          <div
            style={{
              background: "#dcfce7",
              color: "#166534",
              padding: "12px",
              borderRadius: "10px",
              marginBottom: "18px"
            }}
          >
            {message}
          </div>

        )}


        {error && (

          <div
            style={{
              background: "#fee2e2",
              color: "#991b1b",
              padding: "12px",
              borderRadius: "10px",
              marginBottom: "18px"
            }}
          >
            {error}
          </div>

        )}


        <form
          onSubmit={handleSubmit}
        >

          <div className="form-group">

            <label>
              Receiver Account Number
            </label>

            <input
              className="form-input"
              name="receiverAccountNumber"
              value={
                form.receiverAccountNumber
              }
              onChange={handleChange}
              placeholder="Enter 10-digit account number"
              required
            />

          </div>


          <div className="form-group">

            <label>
              Amount
            </label>

            <input
              className="form-input"
              type="number"
              name="amount"
              min="1"
              value={form.amount}
              onChange={handleChange}
              placeholder="₹ 0.00"
              required
            />

          </div>


          <div className="form-group">

            <label>
              Description
            </label>

            <input
              className="form-input"
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="What is this payment for?"
            />

          </div>


          <button
            className="primary-button"
            disabled={loading}
            style={{
              width: "100%"
            }}
          >

            {loading
              ? "Processing..."
              : "Send Money"}

          </button>

        </form>


        <div
          style={{
            display: "flex",
            gap: "8px",
            alignItems: "center",
            color: "#64748b",
            fontSize: "12px",
            marginTop: "18px"
          }}
        >

          <ShieldCheck size={16} />

          Your transfer is protected
          by SecureBank security.

        </div>

      </div>

    </motion.div>
  );
};


export default Transfer;