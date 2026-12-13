import './Navbar.css'

function Navbar() {
    return (
        <nav>
            <div className="logo">
                <h2>Photorama</h2>
            </div>
            <div className="links">
                <button>Home</button>
                <button>Gallery</button>
                <button>Competitions</button>
            </div>
            
        </nav>
    )
}

export default Navbar