import React, { useState } from 'react';

function Button() {
    const [name, setName] = useState("hello");
    const [age, setAge] = useState(0);
    const incrementAge = () => {
        setAge(age + 1);
    }
    const updatename = () => {
        setName("dilan");
    }

    const resetAge = () => {
        setAge(0);

    }
    const decrementAge = () => {
        setAge(age - 1);
    }

    return (
        <div>
            <p>Name:{name}</p>
            <button onClick={updatename}>setnam</button>

            <p>Age : {age}</p>
            <button onClick={incrementAge}>increment Age</button>
            <button onClick={resetAge}>reset Age</button>
            <button onClick={decrementAge}>decrement Age</button>
        </div>

    )

}
export default Button