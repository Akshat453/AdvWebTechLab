const Landing = () => {
    return (
        <section style={styles.container}>
            <h2>Design Your Dream Space 🏡</h2>
            <p>Premium furniture crafted for comfort and elegance.</p>
            <button style={styles.btn}>Explore Now</button>
        </section>
    );
};

const styles = {
    container: {
        textAlign: "center",
        marginTop: "60px",
    },
    btn: {
        marginTop: "20px",
        padding: "10px 20px",
        backgroundColor: "#1e90ff",
        color: "#fff",
        border: "none",
        cursor: "pointer",
    },
};

export default Landing;