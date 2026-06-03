
/**
 * 
 * @param {title} text displayed on left side of navbar
 * @param {links} array of link + title array pairs 
 * @returns 
 */
function Navbar({ title, links }) {

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container">
                <a className="navbar-brand" href="#">
                    {title}
                </a>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navMenu"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navMenu">
                    <ul className="navbar-nav ms-auto">
                        {links.map((link, index) => {
                            return (
                                <li key={index} className="nav-item">
                                    <a className="nav-link active" href={`${link.url}`}>
                                        {link.title}
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;