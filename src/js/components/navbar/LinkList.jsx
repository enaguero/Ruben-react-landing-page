import PropTypes from "prop-types";

function LinkList({ menuLinks }) {
    const list = menuLinks.map((link, linkIndex) => (
        <li key={link.href} className="nav-item">
            <a className={`nav-link${linkIndex === 0 ? " active" : ""}`} href={link.href} aria-current={linkIndex === 0 ? "page" : undefined}>
                {link.text}
            </a>
        </li>
    ));

    return <>{list}</>;
}

LinkList.propTypes = {
    menuLinks: PropTypes.arrayOf(
        PropTypes.shape({
            text: PropTypes.string.isRequired,
            href: PropTypes.string.isRequired
        })
    ).isRequired
};

export default LinkList;
