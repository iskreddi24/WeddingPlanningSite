import { useState } from "react";

function Hydra() {
    const [details, setDetails] = useState([]);
    const mainDetails = [
        { id: 1, name: "siva", age: 22 },
        { id: 2, name: "Krishna", age: 21 },
        { id: 3, name: "Reddy", age: 22 },
        { id: 4, name: "induri", age: 24 }
    ];

    // const datfill = () => {
    //     console.log(mainDetails);
    //     setDetails(mainDetails[1].id);
    // };


    return (
        <div>


            {mainDetails.map((val) => (
                <div key={val.id}>
                    <h2>{val.name}</h2>
                    <div
                        style={{
                            width: "100px",
                            height: "100px",
                            border: "2px solid black",
                            backgroundColor: "black",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
                            alignItems: "center",
                            padding: "10px"
                        }}
                    >
                        {/* Top box */}
                        <div
                            style={{
                                width: "20px",
                                height: "20px",
                                backgroundColor: "white",
                                border: "2px solid black"
                            }}
                        ></div>

                        {/* Middle row (left + center + right) */}
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                width: "100%"
                            }}
                        >
                            <div
                                style={{
                                    width: "20px",
                                    height: "20px",
                                    backgroundColor: "white",
                                    border: "2px solid black"
                                }}
                            ></div>
                            <div
                                style={{
                                    width: "20px",
                                    height: "20px",
                                    backgroundColor: "white",
                                    border: "2px solid black"
                                }}
                            ></div>
                            <div
                                style={{
                                    width: "20px",
                                    height: "20px",
                                    backgroundColor: "white",
                                    border: "2px solid black"
                                }}
                            ></div>
                        </div>

                        {/* Bottom box */}
                        <div
                            style={{
                                width: "20px",
                                height: "20px",
                                backgroundColor: "white",
                                border: "2px solid black"
                            }}
                        ></div>
                    </div>

                    <h2>{val.age}</h2>
                </div>
            ))}
        </div>
    );
}

export default Hydra;
