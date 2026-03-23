import { createContext, useContext } from "react";

const UserContext = createContext();

const Child = () => {
    const user = useContext(UserContext);
    return <h3>Hello {user}</h3>;
};

const ContextDemo = () => {
    return (
        <UserContext.Provider value="Akshat">
            <div style={{ textAlign: "center" }}>
                <h2>useContext Demo</h2>
                <Child />
            </div>
        </UserContext.Provider>
    );
};

export default ContextDemo;