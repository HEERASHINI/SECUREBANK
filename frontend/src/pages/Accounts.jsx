import {
  useEffect,
  useState
} from "react";

import {
  getMyAccount
} from "../services/accountService";

import formatCurrency
  from "../utils/formatCurrency";

import Loading from "../components/Loading";

const Accounts = () => {

  const [account, setAccount] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    const fetchAccount =
      async () => {

        try {

          const data =
            await getMyAccount();

          setAccount(data);

        } catch (error) {

          console.error(error);

        } finally {

          setLoading(false);

        }
      };

    fetchAccount();

  }, []);


  if (loading) {
    return <Loading />;
  }


  return (
    <div>

      <h1>
        My Account
      </h1>

      {account && (
        <div>

          <p>
            Account Number:
            {" "}
            {account.accountNumber}
          </p>

          <p>
            Account Type:
            {" "}
            {account.accountType}
          </p>

          <h2>
            {formatCurrency(
              account.balance
            )}
          </h2>

          <p>
            Status:
            {" "}
            {account.status}
          </p>

        </div>
      )}

    </div>
  );
};

export default Accounts;