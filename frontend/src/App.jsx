import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";


import {
  AuthProvider
} from "./context/AuthContext";


import Layout
  from "./components/Layout";


import ProtectedRoute
  from "./components/ProtectedRoute";


import AdminRoute
  from "./components/AdminRoute";


import Login
  from "./pages/Login";

import Register
  from "./pages/Register";

import Dashboard
  from "./pages/Dashboard";

import Transfer
  from "./pages/Transfer";

import Deposit
  from "./pages/Deposit";

import Withdraw
  from "./pages/Withdraw";

import Transactions
  from "./pages/Transactions";

import Cards
  from "./pages/Cards";

import Loans
  from "./pages/Loans";

import Notifications
  from "./pages/Notifications";

import Profile
  from "./pages/Profile";

import Settings
  from "./pages/Settings";

import AdminDashboard
  from "./pages/AdminDashboard";

import AdminUsers
  from "./pages/AdminUsers";

import AdminLoans
  from "./pages/AdminLoans";


const App = () => {

  return (

    <AuthProvider>

      <BrowserRouter>

        <Routes>

          {/* PUBLIC */}

          <Route
            path="/login"
            element={
              <Login />
            }
          />

          <Route
            path="/register"
            element={
              <Register />
            }
          />


          {/* CUSTOMER */}

          <Route
            element={
              <ProtectedRoute />
            }
          >

            <Route
              element={
                <Layout />
              }
            >

              <Route
                path="/dashboard"
                element={
                  <Dashboard />
                }
              />

              <Route
                path="/transfer"
                element={
                  <Transfer />
                }
              />

              <Route
                path="/deposit"
                element={
                  <Deposit />
                }
              />

              <Route
                path="/withdraw"
                element={
                  <Withdraw />
                }
              />

              <Route
                path="/transactions"
                element={
                  <Transactions />
                }
              />

              <Route
                path="/cards"
                element={
                  <Cards />
                }
              />

              <Route
                path="/loans"
                element={
                  <Loans />
                }
              />

              <Route
                path="/notifications"
                element={
                  <Notifications />
                }
              />

              <Route
                path="/profile"
                element={
                  <Profile />
                }
              />

              <Route
                path="/settings"
                element={
                  <Settings />
                }
              />

            </Route>

          </Route>


          {/* ADMIN */}

          <Route
            element={
              <AdminRoute />
            }
          >

            <Route
              path="/admin"
              element={
                <AdminDashboard />
              }
            />

            <Route
              path="/admin/users"
              element={
                <AdminUsers />
              }
            />

            <Route
              path="/admin/loans"
              element={
                <AdminLoans />
              }
            />

          </Route>


          <Route
            path="/"
            element={
              <Navigate
                to="/login"
                replace
              />
            }
          />

          <Route
            path="*"
            element={
              <Navigate
                to="/login"
                replace
              />
            }
          />

        </Routes>

      </BrowserRouter>

    </AuthProvider>

  );
};


export default App;