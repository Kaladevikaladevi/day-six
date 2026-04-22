import Card from "../../components/Card"

export default function Dashboard() {
    return (
        <div>
            <h1 >Dashboard</h1>
            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "20px",
            }}>

                <div className="card">
                    <h2>Users</h2>
                    <p>100 user</p>

                </div>
                <div className="card">
                    <h2>Sales</h2>
                    <p>&5000</p>

                </div>

                <div className="card">
                    <h2>Orders</h2>
                    <p>300 Orders</p>

                </div>

                <div className="card">
                    <h2>Revenue</h2>
                    <p>$12000</p>

                </div>

            </div>

        </div>
    )
}