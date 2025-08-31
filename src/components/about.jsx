import { useState } from 'react';

function About() {
    const [randomNumber, setRandomNumber] = useState(null);

    const generateRandomNumber = () => {
        const number = Math.round(Math.random() * 100);
        setRandomNumber(number);
    };

    return (
        <div>
            <h2>About</h2>
            <button onClick={generateRandomNumber}>Generate Random Number</button>
            {randomNumber !== null && <p>Random Number: {randomNumber}</p>}
        </div>
    );
}

export default About;