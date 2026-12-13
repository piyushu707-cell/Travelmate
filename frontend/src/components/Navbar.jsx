import { Link, useNavigate, useLocation } from "react-router-dom";
import {
    Menu,
    X,
    UserCircle,
    LogOut,
    LayoutDashboard,
    Compass,
    Map,
    BriefcaseBusiness,
    Home
} from "lucide-react";

import { useState } from "react";
import { useAuth } from "../context/AuthContext";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const { user, isAuthenticated, logout } = useAuth();

    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        setMenuOpen(false);
        navigate("/login");
    };

    const closeMenu = () => setMenuOpen(false);

    const navLinks = [
        { name: "Home", path: "/", icon: <Home size={18} /> },
        { name: "Dashboard", path: "/dashboard", icon: <LayoutDashboard size={18} /> },
        { name: "Explore", path: "/explore", icon: <Compass size={18} /> },
        { name: "Trip Planner", path: "/trip-planner", icon: <Map size={18} /> },
        { name: "My Trips", path: "/my-trips", icon: <BriefcaseBusiness size={18} /> }
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/95 backdrop-blur-md">

            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6">

                {/* PIYUSH UPADHYAY LOGO */}

                <Link
                    to="/dashboard"
                    onClick={closeMenu}
                    className="flex shrink-0 items-center gap-2"
                >
                    <img
                        src="/piyush-upadhyay-pu-logo.png"
                        alt="Piyush Upadhyay PU Logo"
                        className="h-14 w-14 object-contain"
                    />

                    <div className="leading-tight">
                        <h2 className="text-base font-bold tracking-wide text-blue-950 sm:text-lg">
                            Piyush Upadhyay
                        </h2>

                        <p className="text-[10px] font-medium tracking-wide text-purple-700 sm:text-xs">
                            Dream • Travel • Explore
                        </p>

                        <p className="text-[9px] text-gray-500">
                            TravelMate Developer
                        </p>
                    </div>
                </Link>

                {/* DESKTOP NAVIGATION */}

                <div className="hidden items-center gap-5 lg:flex">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`flex items-center gap-2 text-sm font-medium transition ${
                                isActive(link.path)
                                    ? "text-blue-600"
                                    : "text-gray-600 hover:text-blue-600"
                            }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* DESKTOP AUTHENTICATION */}

                <div className="hidden items-center gap-4 md:flex">
                    {isAuthenticated ? (
                        <>
                            <Link
                                to="/profile"
                                className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-blue-600"
                            >
                                <UserCircle size={20} />
                                {user?.fullName || "My Profile"}
                            </Link>

                            <button
                                onClick={handleLogout}
                                className="rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-100"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link
                                to="/login"
                                className="text-sm font-semibold text-gray-700 hover:text-blue-600"
                            >
                                Login
                            </Link>

                            <Link
                                to="/register"
                                className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                            >
                                Sign Up
                            </Link>
                        </>
                    )}
                </div>

                {/* MOBILE MENU BUTTON */}

                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 lg:hidden"
                    aria-label="Toggle navigation menu"
                >
                    {menuOpen ? <X size={25} /> : <Menu size={25} />}
                </button>

            </div>

            {/* MOBILE NAVIGATION */}

            {menuOpen && (
                <div className="border-t border-gray-100 bg-white px-6 py-5 lg:hidden">
                    <div className="flex flex-col gap-5">

                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                onClick={closeMenu}
                                className={`flex items-center gap-3 font-medium ${
                                    isActive(link.path)
                                        ? "text-blue-600"
                                        : "text-gray-700 hover:text-blue-600"
                                }`}
                            >
                                {link.icon}
                                {link.name}
                            </Link>
                        ))}

                        <hr className="border-gray-100" />

                        {isAuthenticated ? (
                            <>
                                <Link
                                    to="/profile"
                                    onClick={closeMenu}
                                    className="flex items-center gap-3 font-medium text-gray-700"
                                >
                                    <UserCircle size={19} />
                                    My Profile
                                </Link>

                                <button
                                    onClick={handleLogout}
                                    className="flex items-center gap-3 text-left font-semibold text-red-600"
                                >
                                    <LogOut size={18} />
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    onClick={closeMenu}
                                    className="font-medium text-gray-700"
                                >
                                    Login
                                </Link>

                                <Link
                                    to="/register"
                                    onClick={closeMenu}
                                    className="rounded-lg bg-blue-600 px-5 py-3 text-center font-semibold text-white"
                                >
                                    Sign Up
                                </Link>
                            </>
                        )}

                    </div>
                </div>
            )}

        </nav>
    );
}

export default Navbar;
