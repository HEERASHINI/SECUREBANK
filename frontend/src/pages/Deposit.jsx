import {
  useState
} from "react";

import {
  ArrowDownToLine
} from "lucide-react";

import {
  motion
} from "framer-motion";

import api from "../services/api";


const Deposit = () => {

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
          "/transactions/deposit",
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
        "Deposit failed"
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
            Deposit Money
          </h1>

          <p>
            Add funds to your bank
            account.
          </p>

        </div>

      </div>


      <div className="form-card">

        <div className="stat-icon">
          <ArrowDownToLine size={20} />
        </div>


        <h3
          style={{
            marginTop: "18px",
            marginBottom: "20px"
          }}
        >
          Deposit Funds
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
              Deposit Amount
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
              : "Deposit Money"}

          </button>

        </form>

      </div>

    </motion.div>
  );
};


export default Deposit;