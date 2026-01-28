import {Link} from "react-router-dom"


 export default function Navbar() {

    const isLoggedIn = true;

    return(
        <nav>
            <Link to="/dashboardPage">DashboardPage</Link>
            <Link to="/aboutPage">AboutPage</Link>

            {isLoggedIn && <Link to="/logout">Logout</Link>}
            {!isLoggedIn && <Link to="/loginPage">Login</Link>}
            
        </nav>
    );
}