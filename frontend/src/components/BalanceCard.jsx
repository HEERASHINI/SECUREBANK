import formatCurrency
  from "../utils/formatCurrency";

const BalanceCard = ({
  balance
}) => {

  return (
    <div className="balance-card">

      <p>
        Available Balance
      </p>

      <h1>
        {formatCurrency(
          balance
        )}
      </h1>

    </div>
  );
};

export default BalanceCard;