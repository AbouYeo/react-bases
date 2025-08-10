import { useState } from "react";

export default function Counter() {
    const [number, setNumber] = useState(5);

    const increaseNumber = () => {
        setNumber(number + 1);
    };
    const decreaseNumber = () => {
        setNumber(number - 1);
    };

    return (
        <div className="container flex bg-blue-200 w-sm h-100 items-center justify-center">
            <p className="px-5 py-3 flex gap-2 items-center justify-center ">
                <button onClick={increaseNumber} className="btn btn-success">
                    +
                </button>
                <span>{number}</span>
                <button onClick={decreaseNumber} className="btn btn-warning">
                    -
                </button>
            </p>
        </div>
    );
}
