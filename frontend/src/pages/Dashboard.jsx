import {
  useEffect,
  useState
} from "react";

import {
  ArrowDownLeft,
  ArrowUpRight,
  Wallet,
  CreditCard,
  TrendingUp
} from "lucide-react";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import {
  motion
} from "framer-motion";

import api from "../services/api";

import StatCard
  from "../components/StatCard";

import {
  useAuth
} from "../context/AuthContext";


const Dashboard = () => {

  const { user } =
    useAuth();


  const [account, setAccount] =
    useState(null);

  const [transactions, setTransactions] =
    useState([]);


  const [loading, setLoading] =
    useState(true);


  useEffect(() => {

    const loadData =
      async () => {

        try {

          const [
            accountResponse,
            transactionResponse
          ] =
            await Promise.all([
              api.get("/accounts/me"),
              api.get("/transactions")
            ]);


          setAccount(
            accountResponse.data
          );

          setTransactions(
            transactionResponse.data
          );

        } catch (error) {

          console.error(error);

        } finally {

          setLoading(false);

        }

      };


    loadData();

  }, []);


  if (loading) {

    return (
      <div>
        Loading dashboard...
      </div>
    );

  }


  const deposits =
    transactions
      .filter(
        t =>
          t.type === "deposit" ||
          (
            t.toAccount?._id ===
            account?._id
          )
      )
      .reduce(
        (sum, t) =>
          sum + Number(t.amount),
        0
      );


  const withdrawals =
    transactions
      .filter(
        t =>
          t.type === "withdraw"
      )
      .reduce(
        (sum, t) =>
          sum + Number(t.amount),
        0
      );


  const chartData = [
    {
      month: "Jan",
      balance: 18000
    },
    {
      month: "Feb",
      balance: 24000
    },
    {
      month: "Mar",
      balance: 21000
    },
    {
      month: "Apr",
      balance: 30000
    },
    {
      month: "May",
      balance: 27000
    },
    {
      month: "Jun",
      balance:
        account?.balance || 0
    }
  ];


  return (
    <div>

      <div className="page-header">

        <div>

          <h1>
            Good morning,{" "}
            {user?.name?.split(" ")[0]}
            👋
          </h1>

          <p>
            Here's what's happening
            with your money today.
          </p>

        </div>

      </div>


      <div className="stats-grid">

        <StatCard
          title="Total Balance"
          value={`₹${(
            account?.balance || 0
          ).toLocaleString("en-IN")}`}
          change="Available balance"
          icon={Wallet}
        />


        <StatCard
          title="Total Deposits"
          value={`₹${deposits.toLocaleString(
            "en-IN"
          )}`}
          change="Money received"
          icon={ArrowDownLeft}
        />


        <StatCard
          title="Withdrawals"
          value={`₹${withdrawals.toLocaleString(
            "en-IN"
          )}`}
          change="Money withdrawn"
          icon={ArrowUpRight}
        />


        <StatCard
          title="Transactions"
          value={transactions.length}
          change="Recent activity"
          icon={TrendingUp}
        />

      </div>


      <div className="dashboard-grid">

        <motion.div
          className="panel"
          initial={{
            opacity: 0,
            y: 15
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
        >

          <div className="panel-header">

            <h3>
              Balance Overview
            </h3>

            <span>
              Last 6 months
            </span>

          </div>


          <ResponsiveContainer
            width="100%"
            height={280}
          >

            <LineChart
              data={chartData}
            >

              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis
                dataKey="month"
              />

              <YAxis />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="balance"
                stroke="#2563eb"
                strokeWidth={3}
                dot={false}
              />

            </LineChart>

          </ResponsiveContainer>

        </motion.div>


        <motion.div
          className="bank-card"
          initial={{
            opacity: 0,
            scale: 0.97
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
        >

          <div className="card-brand">

            <strong>
              SecureBank
            </strong>

            <CreditCard size={27} />

          </div>


          <div className="card-chip" />


          <div className="card-number">

            {account?.accountNumber
              ?.replace(
                /(.{4})/g,
                "$1 "
              )}

          </div>


          <div className="card-footer">

            <div>

              <small>
                ACCOUNT HOLDER
              </small>

              <strong>
                {user?.name}
              </strong>

            </div>


            <div>

              <small>
                ACCOUNT TYPE
              </small>

              <strong>
                {account?.accountType}
              </strong>

            </div>

          </div>

        </motion.div>

      </div>


      <div className="panel">

        <div className="panel-header">

          <h3>
            Recent Transactions
          </h3>

          <span>
            Latest activity
          </span>

        </div>


        <div className="table-wrapper">

          <table className="transaction-table">

            <thead>

              <tr>

                <th>
                  Transaction
                </th>

                <th>
                  Type
                </th>

                <th>
                  Amount
                </th>

                <th>
                  Status
                </th>

                <th>
                  Date
                </th>

              </tr>

            </thead>


            <tbody>

              {transactions
                .slice(0, 6)
                .map(transaction => (

                  <tr
                    key={
                      transaction._id
                    }
                  >

                    <td>

                      <div className="transaction-name">

                        <div className="transaction-icon">

                          {transaction.type ===
                          "deposit"
                            ? (
                              <ArrowDownLeft
                                size={17}
                              />
                            )
                            : (
                              <ArrowUpRight
                                size={17}
                              />
                            )}

                        </div>

                        <div>

                          <strong>
                            {
                              transaction.description ||
                              transaction.type
                            }
                          </strong>

                          <div
                            style={{
                              color:
                                "#64748b",
                              fontSize:
                                "11px"
                            }}
                          >
                            {
                              transaction.reference
                            }
                          </div>

                        </div>

                      </div>

                    </td>


                    <td>
                      {transaction.type}
                    </td>


                    <td
                      className={
                        transaction.type ===
                        "deposit"
                          ? "amount-positive"
                          : "amount-negative"
                      }
                    >
                      ₹
                      {Number(
                        transaction.amount
                      ).toLocaleString(
                        "en-IN"
                      )}
                    </td>


                    <td>

                      <span className="badge badge-success">

                        {
                          transaction.status
                        }

                      </span>

                    </td>


                    <td>

                      {new Date(
                        transaction.createdAt
                      ).toLocaleDateString()}

                    </td>

                  </tr>

                ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};


export default Dashboard;