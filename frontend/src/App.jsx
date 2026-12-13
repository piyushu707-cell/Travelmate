import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
    Outlet
} from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

// Authentication Pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";

// Main Pages
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Explore from "./pages/Explore";
import TripPlanner from "./pages/TripPlanner";
import MyTrips from "./pages/MyTrips";
import Profile from "./pages/Profile";
import Weather from "./pages/Weather";
import DestinationDetails from "./pages/DestinationDetails";
import AITravelAssistant from "./pages/AITravelAssistant";

import "./App.css";


// Layout for authenticated users
function PrivateLayout() {
    return (
        <div className="app-container">

            <Navbar />

            <main>
                <Outlet />
            </main>

            <Footer />

        </div>
    );
}


function App() {
    return (
        <AuthProvider>

            <BrowserRouter>

                <Routes>

                    {/* PUBLIC ROUTES */}

                    <Route
                        path="/login"
                        element={<Login />}
                    />

                    <Route
                        path="/register"
                        element={<Register />}
                    />

                    <Route
                        path="/forgot-password"
                        element={<ForgotPassword />}
                    />


                    {/* PROTECTED ROUTES */}

                    <Route element={<ProtectedRoute />}>

                        <Route element={<PrivateLayout />}>

                            <Route
                                path="/"
                                element={<Home />}
                            />

                            <Route
                                path="/dashboard"
                                element={<Dashboard />}
                            />

                            <Route
                                path="/explore"
                                element={<Explore />}
                            />

                            <Route
                                path="/destination/:destinationName"
                                element={<DestinationDetails />}
                            />

                            <Route
                                path="/trip-planner"
                                element={<TripPlanner />}
                            />

                            <Route
                                path="/my-trips"
                                element={<MyTrips />}
                            />

                            <Route
                                path="/profile"
                                element={<Profile />}
                            />

                            <Route
                                path="/weather"
                                element={<Weather />}
                            />

                            {/* AI Travel Assistant */}
                            <Route
                                path="/ai-assistant"
                                element={<AITravelAssistant />}
                            />

                        </Route>

                    </Route>


                    {/* UNKNOWN ROUTES */}

                    <Route
                        path="*"
                        element={<Navigate to="/" replace />}
                    />

                </Routes>

            </BrowserRouter>

        </AuthProvider>
    );
}

export default App;
