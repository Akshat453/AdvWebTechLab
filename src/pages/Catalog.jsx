import ProductItem from "../components/ProductItem";

const Catalog = () => {
    return (
        <div style={styles.container}>
            <h1>Furniture Products</h1>

            <div style={styles.grid}>

                {/* Product 1 */}
                <ProductItem
                    name="Luxury Sofa"
                    price="₹25,000"
                    color="Grey"
                    manufacturer="Urban Living"
                    image="https://www.duroflexworld.com/cdn/shop/files/1_6.jpg?v=1746564300"
                />

                {/* Product 2 */}
                <ProductItem
                    name="Wooden Bed"
                    price="₹18,000"
                    color="Brown"
                    manufacturer="WoodWorks"
                    image="https://images.unsplash.com/photo-1505691938895-1758d7feb511"
                />

                {/* Product 3 */}
                <ProductItem
                    name="Dining Table"
                    price="₹12,000"
                    color="Dark Brown"
                    manufacturer="HomeStyle"
                    image="https://m.media-amazon.com/images/I/61eHMsgYtkL._AC_UF894,1000_QL80_.jpg"
                />

                {/* Default Product (No props passed) */}
                <ProductItem />

            </div>
        </div>
    );
};

const styles = {
    container: {
        textAlign: "center",
        marginTop: "40px"
    },
    grid: {
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        flexWrap: "wrap",
        marginTop: "20px"
    }
};

export default Catalog;