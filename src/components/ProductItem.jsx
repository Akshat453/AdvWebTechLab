import { useState } from "react";

const ProductItem = ({
    name = "Default Chair",
    price = "₹999",
    color = "White",
    manufacturer = "No Brand",
    image = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7PVQX1l0dRmXVNhth1BoGeqUEJhHyScO0Kg&s"
}) => {

    const [likes, setLikes] = useState(0);

    return (
        <div style={styles.card}>
            <img src={image} alt={name} style={styles.img} />

            <h3>{name}</h3>
            <p>Price: {price}</p>
            <p>Color: {color}</p>
            <p>Brand: {manufacturer}</p>

            {/* LIKE BUTTON */}
            <button onClick={() => setLikes(likes + 1)} style={styles.btn}>
                ❤️ Like ({likes})
            </button>
        </div>
    );
};

const styles = {
    card: {
        border: "1px solid #ddd",
        padding: "15px",
        borderRadius: "10px",
        width: "200px",
        textAlign: "center",
    },
    img: {
        width: "100%",
        height: "120px",
        objectFit: "cover",
    },
    btn: {
        marginTop: "10px",
        backgroundColor: "#ff4d4d",
        color: "white",
        border: "none",
        padding: "5px 10px",
        cursor: "pointer",
    },
};

export default ProductItem;