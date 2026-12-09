import LoginPage from "./LoginPage.jsx";
import PricesPage from "./PricesPage.jsx";

function App() {
  return window.location.pathname === "/login" ? (
    <LoginPage />
  ) : (
    <PricesPage />
  );
}

export default App;
