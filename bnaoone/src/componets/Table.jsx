function Table() {
    const numbers = [1,2,3,4,5,6,7,8,9,10];

    const result = numbers.map((numbers) => numbers * 5);

    return (
        <div>
            {result.map((item, index) => (
                <p key={index}>{item}</p>
            ))}
        </div>
    );
}

export default Table;