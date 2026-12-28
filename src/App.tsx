import { Route, Routes } from "react-router"
import LoginPage from "./pages/loginPage"
import HomePage from "./pages/homePage"
import BookingPage from "./pages/boookingPage"

function App() {
   return (
      <>
         <div>
            <h1 className="text-2xl font-bold">Työttömät tradenomit palvelu</h1>
         </div>
         <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/book-a-job" element={<BookingPage />} />
            <Route path="/sign-up" element={<LoginPage />} />
         </Routes>
      </>
   )
}

export default App
