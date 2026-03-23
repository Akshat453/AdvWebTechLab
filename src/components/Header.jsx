import { NavLink } from "react-router-dom";

const Header = () => {
    return (
        <header style={styles.header}>
            <h1 style={styles.logo}>FurniCraft</h1>

            <nav>
                <NavLink to="/" style={styles.link}>Home</NavLink>
                <NavLink to="/catalog" style={styles.link}>Catalog</NavLink>
                <NavLink to="/feedback" style={styles.link}>Feedback</NavLink>

                {/* Forms */}
                <NavLink to="/review-form" style={styles.link}>Review Form</NavLink>
                <NavLink to="/ref-form" style={styles.link}>Ref Form</NavLink>

                {/* ✅ NEW HOOK LINKS */}
                <NavLink to="/reducer" style={styles.link}>useReducer</NavLink>
                <NavLink to="/memo" style={styles.link}>useMemo</NavLink>
                <NavLink to="/callback" style={styles.link}>useCallback</NavLink>
                <NavLink to="/context" style={styles.link}>useContext</NavLink>
                <NavLink to="/effect" style={styles.link}>useEffect</NavLink>
                <NavLink to="/custom-hook" style={styles.link}>Custom Hook</NavLink>
            </nav>
        </header>
    );
};

const styles = {
    header: {
        display: "flex",
        justifyContent: "space-around",
        alignItems: "center",
        padding: "12px",
        backgroundColor: "#1e1e2f",
        color: "#fff",
        flexWrap: "wrap"
    },
    logo: {
        letterSpacing: "2px",
    },
    link: {
        margin: "0 10px",
        color: "#f5f5f5",
        textDecoration: "none",
        fontWeight: "bold",
    },
};

export default Header;