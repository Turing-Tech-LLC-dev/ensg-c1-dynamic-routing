import { Link } from "react-router";

function Header() {
    return (
        <header className="h-20 border-b border-black/50 sticky top-0 z-10 w-full px-12 bg-white">
            <nav className="w-full h-full flex justify-between items-center">
                <h1 className="font-bold">Routing in React</h1>

                <ul className="flex gap-4">
                    <li>
                        <Link to="/">Home</Link>
                    </li>

                    <li>
                        <Link to="/students">Students</Link>
                    </li>
                </ul>
            </nav>
        </header>
    )
}

export default Header;