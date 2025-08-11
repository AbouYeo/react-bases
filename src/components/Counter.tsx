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
        <div className="container h-100 my-auto mx-auto flex bg-blue-200 w-sm items-center justify-center">
            <p className="px-5 py-3 flex gap-2 items-center ">
                <button onClick={increaseNumber} className="btn btn-success">
                    +
                </button>
                <span
                    className={`font-bold font text-xl ${
                        number > 0 ? "text-green-600" : "text-red-600"
                    }`}
                >
                    {number}
                </span>
                <button onClick={decreaseNumber} className="btn btn-warning">
                    -
                </button>
            </p>
        </div>
    );
}
