import {Link} from "react-router"

const Navbar = () => {


    return (
        <div className="w-full flex justify-center p-5">
            <div className="w-[1200px] flex justify-between">
                <div>
                    <h1>Logo</h1>
                </div>
                <div>
                    <ul className="flex gap-5">
                        <li><Link className="cursor-pointer" to="/">Home</Link></li>
                        <li><Link className="cursor-pointer" to="/about">About</Link></li>
                        <li>Contact Us</li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Navbar;