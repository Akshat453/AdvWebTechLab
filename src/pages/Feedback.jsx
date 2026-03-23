const reviews = [
    { id: 1, text: "Excellent furniture quality!" },
    { id: 2, text: "Fast delivery and great service." },
    { id: 3, text: "Affordable and stylish." },
];

const Feedback = () => {
    return (
        <div style={styles.box}>
            <h2>Customer Feedback</h2>

            {reviews.map((r) => (
                <div key={r.id} style={styles.review}>
                    <p>💬 {r.text}</p>
                </div>
            ))}
        </div>
    );
};

const styles = {
    box: {
        textAlign: "center",
        marginTop: "50px",
    },
    review: {
        margin: "10px auto",
        padding: "10px",
        width: "50%",
        backgroundColor: "#f0f0f0",
        borderRadius: "8px",
    },
};

export default Feedback;