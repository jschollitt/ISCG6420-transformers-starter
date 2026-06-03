
/**
 * 
 * @param {title} text displayed on the footer
 * @returns 
 */
function Footer({ title }) {

    return (
        <footer className="bg-dark text-white text-center py-3 mt-5">
            <div className="container">
                <p className="mb-0">
                    { title }
                </p>
            </div>
        </footer>
    );
}

export default Footer;