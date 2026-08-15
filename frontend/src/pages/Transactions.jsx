import {
  useEffect,
  useState
} from "react";

import {
  Download,
  ArrowDownLeft,
  ArrowUpRight
} from "lucide-react";

import api from "../services/api";


const Transactions = () => {

  const [transactions, setTransactions] =
    useState([]);

  const [loading, setLoading] =
    useState(true);


  useEffect(() => {

    const load =
      async () => {

        try {

          const response =
            await api.get(
              "/transactions"
            );

          setTransactions(
            response.data
          );

        } catch (error) {

          console.error(error);

        } finally {

          setLoading(false);

        }

      };


    load();

  }, []);


  const download =
    async () => {

      const response =
        await api.get(
          "/transactions/statement",
          {
            responseType: "blob"
          }
        );


      const url =
        URL.createObjectURL(
          response.data
        );


      const link =
        document.createElement("a");


      link.href = url;

      link.download =
        "securebank-statement.pdf";

      link.click();

      URL.revokeObjectURL(url);

    };


  if (loading) {
    return <p>Loading...</p>;
  }


  return (
    <div>

      <div className="page-header">

        <div>

          <h1>
            Transactions
          </h1>

          <p>
            Your complete banking
            activity.
          </p>

        </div>


        <button
          className="secondary-button"
          onClick={download}
        >
          <Download
            size={16}
            style={{
              verticalAlign: "middle",
              marginRight: "6px"
            }}
          />

          Download Statement

        </button>

      </div>


      <div className="panel">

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

              {transactions.map(
                transaction => {

                  const incoming =
                    transaction.type ===
                    "deposit";


                  return (

                    <tr
                      key={
                        transaction._id
                      }
                    >

                      <td>

                        <div className="transaction-name">

                          <div className="transaction-icon">

                            {incoming
                              ? <ArrowDownLeft
                                  size={17}
                                />
                              : <ArrowUpRight
                                  size={17}
                                />}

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
                          incoming
                            ? "amount-positive"
                            : "amount-negative"
                        }
                      >
                        {incoming
                          ? "+"
                          : "-"}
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
                        ).toLocaleString()}
                      </td>

                    </tr>

                  );

                }
              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};


export default Transactions;