import { Route, Routes, useLocation } from "react-router"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import { House } from "lucide-react"
import NotFound from "./pages/NotFound"
import HomePage from "./pages/HomePage"
import { useEffect, useState } from "react"
import EventDetailsPage from "./pages/EventDetails"
import { Toaster } from "sonner"
import FavoritesPage from "./pages/FavouritesPage"
import ExplorePage from "./pages/ExplorePage"
import DashboardPage from "./pages/DashboardPage"
import ProfilePage from "./pages/ProfilePage"
import MyRegistrationsPage from "./pages/MyRegistrationsPage"
import CreateEventPage from "./pages/CreateEventPage"

export function GetOnTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])
}


function App() {

  return (
    <div>
      <GetOnTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/events/:slug" element={<EventDetailsPage />} />
        <Route path="/favorites" element={<FavoritesPage/>}/>
        <Route path="/explore" element={<ExplorePage/>}/>
        <Route path="/profile" element={<ProfilePage/>}/>
        <Route path="/dashboard" element={<DashboardPage/>}/>
        <Route path="/my-registrations" element={<MyRegistrationsPage/>}/>
        <Route path="/create-event" element={<CreateEventPage/>}/>
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Toaster
        richColors
        toastOptions={{
          style: {
            borderRadius: "1rem",
            border: "1px solid #EBE8DF",
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontSize: "13px",
          },
        }}
      />

      <Footer/>
    </div>

  )
}

export default App
