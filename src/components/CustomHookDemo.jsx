import useDefault from "../hooks/useDefault";

const CustomHookDemo = () => {
    const [name, setName] = useDefault("", "Guest User");

    return (
        <div style={{ textAlign: "center" }}>
            <h2>Custom Hook Demo</h2>

            <h3>{name}</h3>

            <input
                type="text"
                placeholder="Enter name"
                onChange={(e) => setName(e.target.value)}
            />
        </div>
    );
};

export default CustomHookDemo;