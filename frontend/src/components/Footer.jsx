import { Link } from "react-router-dom";
import { Plane, MapPin, Mail, Phone } from "lucide-react";

function Footer() {
    return (
        <footer className="bg-gray-950 text-gray-300">

            <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-4">

                {/* BRAND */}
                <div>
                    <Link to="/" className="mb-5 flex items-center gap-2 text-2xl font-bold text-white">
                        <Plane className="text-blue-500" size={28} />
                        TravelMate
                    </Link>

                    <p className="max-w-xs text-sm leading-7 text-gray-400">
                        Your smart travel companion. Discover destinations,
                        plan journeys and manage your travel budget with ease.
                    </p>
                </div>

                {/* QUICK LINKS */}
                <div>
                    <h3 className="mb-5 text-lg font-bold text-white">
                        Quick Links
                    </h3>

                    <ul className="space-y-3 text-sm">
                        <li><Link to="/" className="hover:text-blue-400">Home</Link></li>
                        <li><Link to="/explore" className="hover:text-blue-400">Explore</Link></li>
                        <li><Link to="/trip-planner" className="hover:text-blue-400">Trip Planner</Link></li>
                        <li><Link to="/my-trips" className="hover:text-blue-400">My Trips</Link></li>
                    </ul>
                </div>

                {/* ACCOUNT */}
                <div>
                    <h3 className="mb-5 text-lg font-bold text-white">
                        My Account
                    </h3>

                    <ul className="space-y-3 text-sm">
                        <li><Link to="/login" className="hover:text-blue-400">Login</Link></li>
                        <li><Link to="/register" className="hover:text-blue-400">Register</Link></li>
                        <li><Link to="/profile" className="hover:text-blue-400">My Profile</Link></li>
                    </ul>
                </div>

                {/* CONTACT */}
                <div>
                    <h3 className="mb-5 text-lg font-bold text-white">
                        Contact Us
                    </h3>

                    <div className="space-y-4 text-sm">
                        <p className="flex items-center gap-3">
                            <Mail size={17} className="text-blue-400" />
                            support@travelmate.com
                        </p>

                        <p className="flex items-center gap-3">
                            <Phone size={17} className="text-blue-400" />
                            +91 00000 00000
                        </p>

                        <p className="flex items-center gap-3">
                            <MapPin size={17} className="text-blue-400" />
                            India
                        </p>
                    </div>
                </div>

            </div>

            {/* COPYRIGHT */}
            <div className="border-t border-gray-800 px-6 py-6 text-center text-sm text-gray-500">
                © {new Date().getFullYear()} TravelMate. All rights reserved.
            </div>

        </footer>
    );
}

export default Footer;