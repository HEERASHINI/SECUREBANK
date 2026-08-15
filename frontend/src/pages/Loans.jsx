import {
  Landmark,
  Plus,
  ArrowRight,
  X,
  Loader2
} from "lucide-react";

import { useEffect, useState } from "react";

import {
  applyLoan,
  getMyLoans,
  repayLoan
} from "../services/loanService";


const Loans = () => {

  const [loans, setLoans] = useState([]);

  const [loading, setLoading] =
    useState(true);

  const [submitting, setSubmitting] =
    useState(false);

  const [showApplyForm, setShowApplyForm] =
    useState(false);

  const [selectedProduct, setSelectedProduct] =
    useState(null);

  const [message, setMessage] =
    useState("");

  const [error, setError] =
    useState("");

  const [formData, setFormData] = useState({
    loanType: "",
    amount: "",
    tenure: ""
  });


  const loanProducts = [
    [
      "Personal Loan",
      "Flexible financing for your personal needs."
    ],

    [
      "Education Loan",
      "Finance your education and future."
    ],

    [
      "Vehicle Loan",
      "Make your dream vehicle a reality."
    ],

    [
      "Home Loan",
      "Build your dream home."
    ]
  ];


  // -----------------------------
  // LOAD CUSTOMER LOANS
  // -----------------------------

  const loadLoans = async () => {

    try {

      setLoading(true);
      setError("");

      const response =
        await getMyLoans();

      /*
       * Supports either:
       * response = [...]
       * or
       * response.data = [...]
       */

      const data =
        Array.isArray(response)
          ? response
          : response?.data || [];

      setLoans(data);

    } catch (err) {

      setError(
        err?.response?.data?.message ||
        err?.message ||
        "Unable to load loans."
      );

    } finally {

      setLoading(false);

    }
  };


  useEffect(() => {

    loadLoans();

  }, []);


  // -----------------------------
  // FORM HANDLING
  // -----------------------------

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };


  // -----------------------------
  // OPEN APPLICATION FORM
  // -----------------------------

  const openApplication = (product) => {

    setSelectedProduct(product);

    setFormData({
      loanType: product,
      amount: "",
      tenure: ""
    });

    setMessage("");
    setError("");

    setShowApplyForm(true);

  };


  // -----------------------------
  // APPLY FOR LOAN
  // -----------------------------

  const handleApplyLoan = async (e) => {

    e.preventDefault();

    try {

      setSubmitting(true);
      setMessage("");
      setError("");

      if (
        !formData.loanType ||
        !formData.amount ||
        !formData.tenure
      ) {

        setError(
          "Please fill in all loan details."
        );

        return;
      }


      const amount =
        Number(formData.amount);

      const tenure =
        Number(formData.tenure);


      if (amount <= 0) {

        setError(
          "Loan amount must be greater than zero."
        );

        return;
      }


      if (tenure <= 0) {

        setError(
          "Loan tenure must be greater than zero."
        );

        return;
      }


      await applyLoan({
        loanType: formData.loanType,
        amount,
        tenure
      });


      setMessage(
        "Loan application submitted successfully."
      );


      setShowApplyForm(false);


      setFormData({
        loanType: "",
        amount: "",
        tenure: ""
      });


      await loadLoans();

    } catch (err) {

      setError(
        err?.response?.data?.message ||
        err?.message ||
        "Unable to submit loan application."
      );

    } finally {

      setSubmitting(false);

    }

  };


  // -----------------------------
  // REPAY LOAN
  // -----------------------------

  const handleRepay = async (loan) => {

    try {

      setError("");
      setMessage("");

      const confirmed =
        window.confirm(
          "Are you sure you want to repay this loan?"
        );

      if (!confirmed) {
        return;
      }


      await repayLoan(loan._id);


      setMessage(
        "Loan repayment successful."
      );


      await loadLoans();

    } catch (err) {

      setError(
        err?.response?.data?.message ||
        err?.message ||
        "Unable to repay loan."
      );

    }

  };


  // -----------------------------
  // CALCULATE STATISTICS
  // -----------------------------

  const activeLoans =
    loans.filter(
      (loan) =>
        loan.status === "approved" ||
        loan.status === "active"
    );


  const outstanding =
    activeLoans.reduce(
      (total, loan) =>
        total +
        Number(
          loan.outstandingAmount ??
          loan.remainingAmount ??
          loan.amount ??
          0
        ),
      0
    );


  return (

    <div>

      {/* HEADER */}

      <div className="page-header">

        <div>

          <h1>
            Loans
          </h1>

          <p>
            Explore and manage your
            SecureBank loans.
          </p>

        </div>


        <button
          className="primary-button"
          onClick={() =>
            openApplication(
              "Personal Loan"
            )
          }
        >

          <Plus
            size={16}
            style={{
              verticalAlign:
                "middle",
              marginRight: "6px"
            }}
          />

          Apply for Loan

        </button>

      </div>


      {/* MESSAGES */}

      {message && (

        <div
          style={{
            marginBottom: "20px",
            padding: "12px 15px",
            borderRadius: "10px",
            background: "#ecfdf5",
            color: "#047857"
          }}
        >

          {message}

        </div>

      )}


      {error && (

        <div
          style={{
            marginBottom: "20px",
            padding: "12px 15px",
            borderRadius: "10px",
            background: "#fef2f2",
            color: "#b91c1c"
          }}
        >

          {error}

        </div>

      )}


      {/* STATISTICS */}

      <div className="stats-grid">

        <div className="stat-card">

          <div className="stat-top">

            <span className="stat-title">
              Active Loans
            </span>

            <div className="stat-icon">

              <Landmark size={20} />

            </div>

          </div>

          <div className="stat-value">

            {loading
              ? "..."
              : activeLoans.length}

          </div>

        </div>


        <div className="stat-card">

          <div className="stat-top">

            <span className="stat-title">
              Outstanding
            </span>

            <div className="stat-icon">

              <Landmark size={20} />

            </div>

          </div>

          <div className="stat-value">

            {loading
              ? "..."
              : `₹${outstanding.toLocaleString("en-IN")}`}

          </div>

        </div>

      </div>


      {/* LOAN PRODUCTS */}

      <div className="panel">

        <h3>
          Loan Products
        </h3>


        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(220px,1fr))",
            gap: "15px",
            marginTop: "20px"
          }}
        >

          {loanProducts.map(
            ([title, description]) => (

              <div
                key={title}
                style={{
                  border:
                    "1px solid #e2e8f0",
                  borderRadius:
                    "14px",
                  padding: "20px"
                }}
              >

                <Landmark
                  size={22}
                  color="#2563eb"
                />


                <h4
                  style={{
                    marginTop: "15px"
                  }}
                >

                  {title}

                </h4>


                <p
                  style={{
                    color:
                      "#64748b",
                    fontSize:
                      "12px",
                    lineHeight:
                      1.6,
                    margin:
                      "8px 0 15px"
                  }}
                >

                  {description}

                </p>


                <button
                  className="secondary-button"
                  onClick={() =>
                    openApplication(title)
                  }
                >

                  Apply

                  <ArrowRight
                    size={14}
                    style={{
                      verticalAlign:
                        "middle",
                      marginLeft:
                        "5px"
                    }}
                  />

                </button>

              </div>

            )
          )}

        </div>

      </div>


      {/* MY LOANS */}

      <div
        className="panel"
        style={{
          marginTop: "20px"
        }}
      >

        <h3>
          My Loans
        </h3>


        {loading ? (

          <div
            style={{
              padding: "30px",
              textAlign: "center"
            }}
          >

            <Loader2
              size={24}
              style={{
                animation:
                  "spin 1s linear infinite"
              }}
            />

            <p>
              Loading your loans...
            </p>

          </div>

        ) : loans.length === 0 ? (

          <div
            style={{
              padding: "30px",
              textAlign: "center",
              color: "#64748b"
            }}
          >

            <Landmark
              size={35}
            />

            <p>
              You don't have any loans yet.
            </p>

            <button
              className="primary-button"
              onClick={() =>
                openApplication(
                  "Personal Loan"
                )
              }
            >

              Apply for Your First Loan

            </button>

          </div>

        ) : (

          <div
            style={{
              display: "grid",
              gap: "15px",
              marginTop: "20px"
            }}
          >

            {loans.map((loan) => (

              <div
                key={loan._id}
                style={{
                  border:
                    "1px solid #e2e8f0",
                  borderRadius:
                    "14px",
                  padding: "20px"
                }}
              >

                <div
                  style={{
                    display: "flex",
                    justifyContent:
                      "space-between",
                    alignItems:
                      "center",
                    gap: "15px",
                    flexWrap:
                      "wrap"
                  }}
                >

                  <div>

                    <h4>
                      {loan.loanType ||
                        loan.type ||
                        "Loan"}
                    </h4>

                    <p
                      style={{
                        color:
                          "#64748b",
                        fontSize:
                          "13px"
                      }}
                    >

                      Amount: ₹
                      {Number(
                        loan.amount || 0
                      ).toLocaleString(
                        "en-IN"
                      )}

                    </p>

                    <p
                      style={{
                        color:
                          "#64748b",
                        fontSize:
                          "13px"
                      }}
                    >

                      Tenure:{" "}
                      {loan.tenure || "-"} months

                    </p>

                  </div>


                  <div>

                    <span
                      style={{
                        display:
                          "inline-block",
                        padding:
                          "6px 12px",
                        borderRadius:
                          "20px",
                        fontSize:
                          "12px",
                        background:
                          loan.status ===
                          "approved" ||
                          loan.status ===
                          "active"
                            ? "#dcfce7"
                            : loan.status ===
                              "rejected"
                              ? "#fee2e2"
                              : "#fef3c7",
                        color:
                          loan.status ===
                          "approved" ||
                          loan.status ===
                          "active"
                            ? "#166534"
                            : loan.status ===
                              "rejected"
                              ? "#991b1b"
                              : "#92400e"
                      }}
                    >

                      {loan.status ||
                        "pending"}

                    </span>

                  </div>

                </div>


                {(loan.status ===
                  "approved" ||
                  loan.status ===
                  "active") && (

                  <button
                    className="secondary-button"
                    style={{
                      marginTop: "15px"
                    }}
                    onClick={() =>
                      handleRepay(loan)
                    }
                  >

                    Repay Loan

                  </button>

                )}

              </div>

            ))}

          </div>

        )}

      </div>


      {/* APPLY LOAN MODAL */}

      {showApplyForm && (

        <div
          style={{
            position: "fixed",
            inset: 0,
            background:
              "rgba(15,23,42,0.55)",
            display: "flex",
            alignItems:
              "center",
            justifyContent:
              "center",
            padding: "20px",
            zIndex: 1000
          }}
        >

          <div
            style={{
              background: "#fff",
              width: "100%",
              maxWidth: "500px",
              borderRadius: "18px",
              padding: "25px",
              boxShadow:
                "0 20px 50px rgba(0,0,0,0.2)"
            }}
          >

            <div
              style={{
                display: "flex",
                justifyContent:
                  "space-between",
                alignItems:
                  "center"
              }}
            >

              <div>

                <h2>
                  Apply for Loan
                </h2>

                <p
                  style={{
                    color:
                      "#64748b",
                    fontSize:
                      "13px"
                  }}
                >

                  {selectedProduct}

                </p>

              </div>


              <button
                onClick={() =>
                  setShowApplyForm(false)
                }
                style={{
                  border: "none",
                  background:
                    "transparent",
                  cursor: "pointer"
                }}
              >

                <X size={22} />

              </button>

            </div>


            <form
              onSubmit={
                handleApplyLoan
              }
            >

              <div
                style={{
                  marginTop: "20px"
                }}
              >

                <label>
                  Loan Type
                </label>

                <select
                  name="loanType"
                  value={
                    formData.loanType
                  }
                  onChange={
                    handleChange
                  }
                  style={{
                    width: "100%",
                    padding: "12px",
                    marginTop: "7px",
                    border:
                      "1px solid #cbd5e1",
                    borderRadius:
                      "8px"
                  }}
                >

                  <option value="">
                    Select Loan Type
                  </option>

                  {loanProducts.map(
                    ([title]) => (

                      <option
                        key={title}
                        value={title}
                      >

                        {title}

                      </option>

                    )
                  )}

                </select>

              </div>


              <div
                style={{
                  marginTop: "15px"
                }}
              >

                <label>
                  Loan Amount
                </label>

                <input
                  type="number"
                  name="amount"
                  value={
                    formData.amount
                  }
                  onChange={
                    handleChange
                  }
                  min="1"
                  placeholder="Enter loan amount"
                  style={{
                    width: "100%",
                    padding: "12px",
                    marginTop: "7px",
                    border:
                      "1px solid #cbd5e1",
                    borderRadius:
                      "8px"
                  }}
                />

              </div>


              <div
                style={{
                  marginTop: "15px"
                }}
              >

                <label>
                  Tenure (months)
                </label>

                <input
                  type="number"
                  name="tenure"
                  value={
                    formData.tenure
                  }
                  onChange={
                    handleChange
                  }
                  min="1"
                  placeholder="Enter tenure"
                  style={{
                    width: "100%",
                    padding: "12px",
                    marginTop: "7px",
                    border:
                      "1px solid #cbd5e1",
                    borderRadius:
                      "8px"
                  }}
                />

              </div>


              <button
                type="submit"
                className="primary-button"
                disabled={
                  submitting
                }
                style={{
                  width: "100%",
                  marginTop: "20px"
                }}
              >

                {submitting
                  ? "Submitting..."
                  : "Submit Application"}

              </button>

            </form>

          </div>

        </div>

      )}

    </div>

  );

};


export default Loans;