import { NavLink } from "react-router"

function Header() {
  return (
    <>
    <header className="navbar">
        <nav>
            <ul className="nav-links">                
                <li className="nav-link">
                    <NavLink to="/courses">Kurser</NavLink>
                </li>
                <li className="nav-link">
                    <NavLink to="/course-sessions">Kurstillfällen</NavLink>
                </li>              
                <li className="nav-link">
                    <NavLink to="/teachers">Lärare</NavLink>
                </li>
                <li className="nav-link">
                    <NavLink to="/participants">Deltagare</NavLink>
                </li>
                <li className="nav-link">
                    <NavLink to="/locations">Plats</NavLink>
                </li>
                <li className="nav-link">
                    <NavLink to="/registrations">Registering</NavLink>
                </li>
            </ul>
        </nav>
    </header>
    </>
  )
}

export default Header