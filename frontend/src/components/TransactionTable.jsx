import formatCurrency
  from "../utils/formatCurrency";

const TransactionTable = ({
  transactions
}) => {

  if (
    !transactions ||
    transactions.length === 0
  ) {
    return (
      <p>
        No transactions found.
      </p>
    );
  }

  return (
    <table>

      <thead>
        <tr>
          <th>
            Type
          </th>

          <th>
            Amount
          </th>

          <th>
            Description
          </th>

          <th>
            Status
          </th>
        </tr>
      </thead>

      <tbody>

        {transactions.map(
          (transaction) => (

            <tr
              key={
                transaction._id
              }
            >

              <td>
                {transaction.type}
              </td>

              <td>
                {formatCurrency(
                  transaction.amount
                )}
              </td>

              <td>
                {
                  transaction.description ||
                  "-"
                }
              </td>

              <td>
                {transaction.status}
              </td>

            </tr>
          )
        )}

      </tbody>

    </table>
  );
};

export default TransactionTable;