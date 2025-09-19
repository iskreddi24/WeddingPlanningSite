function Hyderabad() {
    const halls = [
        {
            name: "Royal Grand Function Hall",
            location: "Madhapur, Hyderabad",
            capacity: "500 People",
            price: "₹50,000 per day",
            contact: "9876543210",
        },
        {
            name: "Pearl Banquet Hall",
            location: "Banjara Hills, Hyderabad",
            capacity: "300 People",
            price: "₹35,000 per day",
            contact: "9123456780",
        },
        {
            name: "Lake View Convention Center",
            location: "Hussain Sagar, Hyderabad",
            capacity: "1000 People",
            price: "₹1,20,000 per day",
            contact: "9988776655",
        },
        {
            name: "Green Leaf Gardens",
            location: "Kukatpally, Hyderabad",
            capacity: "800 People",
            price: "₹85,000 per day",
            contact: "9012345678",
        },
        {
            name: "Diamond Palace Function Hall",
            location: "Secunderabad, Hyderabad",
            capacity: "400 People",
            price: "₹45,000 per day",
            contact: "9098765432",
        },
    ];

    return (
        <div style={{ padding: "20px" }}>
            <h1 style={{ color: "darkblue" }}>Plan Your Events in Hyderabad 🎉</h1>
            <p>
                We provide beautiful spaces for weddings, birthdays, and corporate
                events across Hyderabad. Choose from our listed venues:
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "20px" }}>
                {halls.map((hall, index) => (
                    <div key={index} style={{ border: "1px solid gray", borderRadius: "10px", padding: "15px", background: "#f9f9f9" }}>
                        <h2 style={{ color: "darkgreen" }}>{hall.name}</h2>
                        <p><b>📍 Location:</b> {hall.location}</p>
                        <p><b>👥 Capacity:</b> {hall.capacity}</p>
                        <p><b>💰 Price:</b> {hall.price}</p>
                        <p><b>📞 Contact:</b> {hall.contact}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Hyderabad;
