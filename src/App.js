import { useSelector } from "react-redux";
import AccountOperations from "./Features/Accounts/AccountOperations";
import BalanceDisplay from "./Features/Accounts/BalanceDisplay";
import CreateCustomer from "./Features/Customers/CreateCustomer";
import Customer from "./Features/Customers/Customer";
import index from "./index.css";

function App() {
  const fullName = useSelector((state) => state.customer.fullName);
  return (
    <div>
      {fullName === "" ? (
        <CreateCustomer />
      ) : (
        <>
          <AccountOperations />
          <BalanceDisplay />
          <Customer />
        </>
      )}
    </div>
  );
}

export default App;
