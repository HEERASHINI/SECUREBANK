import {
  useState
} from "react";

import {
  ArrowUpFromLine
} from "lucide-react";

import {
  motion
} from "framer-motion";

import api from "../services/api";


const Withdraw = () => {

  const [amount, setAmount] =
    useState("");

  const [message, setMessage] =
    useState("");

  const [error, setError] =
    useState("");

  const [loading, setLoading] =
    useState(false);


  const submit = async e => {

    e.preventDefault();

    setMessage("");
    setError("");
    setLoading(true);


    try {

      const response =
        await api.post(
          "/transactions/withdraw",
          {
            amount:
              Number(amount)
          }
        );


      setMessage(
        response.data.message
      );

      setAmount("");

    } catch (err) {

      setError(
        err.response?.data?.message ||
        "Withdrawal failed"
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
            Withdraw Money
          </h1>

          <p>
            Withdraw funds from your
            bank account.
          </p>

        </div>

      </div>


      <div className="form-card">

        <div className="stat-icon">
          <ArrowUpFromLine size={20} />
        </div>


        <h3
          style={{
            marginTop: "18px",
            marginBottom: "20px"
          }}
        >
          Withdraw Funds
        </h3>


        {message && (
          <div
            style={{
              background: "#dcfce7",
              padding: "12px",
              borderRadius: "10px",
              marginBottom: "15px"
            }}
          >
            {message}
          </div>
        )}


        {error && (
          <div
            style={{
              background: "#fee2e2",
              padding: "12px",
              borderRadius: "10px",
              marginBottom: "15px"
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
              Withdrawal Amount
            </label>

            <input
              className="form-input"
              type="number"
              min="1"
              value={amount}
              onChange={e =>
                setAmount(
                  e.target.value
                )
              }
              placeholder="₹ 0.00"
              required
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
              : "Withdraw Money"}

          </button>

        </form>

      </div>

    </motion.div>
  );
};


export default Withdraw;