import { useState } from "react";

const useDefault = (initialValue, defaultValue) => {
    const [value, setValue] = useState(initialValue || defaultValue);

    return [value, setValue];
};

export default useDefault;