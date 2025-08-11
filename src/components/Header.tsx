import { Link } from "react-router-dom";

export default function Header() {
    return (
        <div className="flex justify-between border  navbar shadow-sm">
            <Link to={"/"} className="btn btn-ghost text-2xl ">
                LOGO
            </Link>
            <nav className="flex justify-between gap-5">
                <Link to={"/likes-counter"} className="btn btn-ghost text-2xl ">
                    Likes Counter
                </Link>
                <Link to={"/about"} className="btn btn-ghost text-2xl ">
                    About
                </Link>
            </nav>
        </div>
    );
}
