import { Link } from "react-router-dom"

const Header = () => {
    return (
        <header className="navbar">
            <nav>
                <ul>
                    <li><Link to="/">Inicio</Link></li>
                    <li><Link to="/search">Buscar</Link></li>
                </ul>
            </nav>
        </header>
    )
}

export default Header