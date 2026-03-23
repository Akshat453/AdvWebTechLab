import { useState } from "react";

const ReviewForm = () => {
    const [form, setForm] = useState({
        name: "",
        rating: "5",
        buyAgain: false,
        message: ""
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setForm({
            ...form,
            [name]: type === "checkbox" ? checked : value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (form.message.length > 25) {
            setError("Message must be less than 25 characters!");
            return;
        }

        setError("");
        console.log("Form Data:", form);
        alert("Review Submitted!");
    };

    return (
        <div style={styles.container}>
            <h2>Customer Review Form</h2>

            <form onSubmit={handleSubmit} style={styles.form}>

                {/* Name */}
                <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={form.name}
                    onChange={handleChange}
                    required
                />

                {/* Rating */}
                <select name="rating" value={form.rating} onChange={handleChange}>
                    <option value="5">5 ⭐</option>
                    <option value="4">4 ⭐</option>
                    <option value="3">3 ⭐</option>
                    <option value="2">2 ⭐</option>
                    <option value="1">1 ⭐</option>
                </select>

                {/* Checkbox */}
                <label>
                    <input
                        type="checkbox"
                        name="buyAgain"
                        checked={form.buyAgain}
                        onChange={handleChange}
                    />
                    Will you buy again?
                </label>

                {/* Message */}
                <textarea
                    name="message"
                    placeholder="Enter message (max 25 chars)"
                    value={form.message}
                    onChange={handleChange}
                />

                {/* Error */}
                {error && <p style={{ color: "red" }}>{error}</p>}

                <button type="submit">Submit</button>
            </form>
        </div>
    );
};

const styles = {
    container: {
        textAlign: "center",
        marginTop: "40px"
    },
    form: {
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        width: "300px",
        margin: "auto"
    }
};

export default ReviewForm;