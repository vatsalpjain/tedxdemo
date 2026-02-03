import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav className="relative z-50 bg-black text-white px-6 py-4">
            <div className="max-w-full mx-auto flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="text-xl font-bold">
                    <span className="text-red-600">TED</span>
                    <span className="text-black bg-white px-0.5">x</span>
                    <span className="text-white">DJSCE</span>
                </Link>

                {/* Navigation Links */}
                <ul className="flex items-center gap-6 text-base">
                    <li>
                        <Link
                            to="/"
                            className="hover:text-red-600 transition-colors duration-200"
                        >
                            Home
                        </Link>
                    </li>
                    <li>
                        <Link
                            to="/talk-library"
                            className="hover:text-red-600 transition-colors duration-200"
                        >
                            Talk Library
                        </Link>
                    </li>
                    <li>
                        <Link
                            to="/events"
                            className="hover:text-red-600 transition-colors duration-200"
                        >
                            Events
                        </Link>
                    </li>
                    <li>
                        <Link
                            to="/membership"
                            className="hover:text-red-600 transition-colors duration-200"
                        >
                            Membership
                        </Link>
                    </li>
                    <li>
                        <Link
                            to="/partners"
                            className="hover:text-red-600 transition-colors duration-200"
                        >
                            Partners
                        </Link>
                    </li>
                    <li>
                        <Link
                            to="/team"
                            className="hover:text-red-600 transition-colors duration-200"
                        >
                            Team
                        </Link>
                    </li>
                    <li>
                        <Link
                            to="/speaker-submission"
                            className="hover:text-red-600 transition-colors duration-200"
                        >
                            Speaker Submission
                        </Link>
                    </li>
                    <li>
                        <Link
                            to="/contact"
                            className="hover:text-red-600 transition-colors duration-200"
                        >
                            Contact
                        </Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
