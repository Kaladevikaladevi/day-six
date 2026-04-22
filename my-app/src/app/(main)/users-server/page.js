const styles = {
    container: {
        minHeight: "100vh",
        padding: "30px",
        background: "linear-gradient(135deg, #ff5e00, #3a3a6a)",
        color: "white",
        fontFamily: "Arial, sans-serif",
    },

    heading: {
        textAlign: "center",
        marginBottom: "30px",
        fontSize: "32px",
    },

    cardContainer: {
        display: "flex",
        flexWrap: "wrap",
        gap: "20px",
        justifyContent: "center",
    },

    table: {
        width: "100%",
        maxWidth: "800px",
        margin: "0 auto",
        borderCollapse: "collapse",
        background: "rgba(255,255,255,0.1)",
        backdropFilter: "blur(10px)",
        borderRadius: "10px",
        overflow: "hidden",
    },

    th: {
        padding: "12px",
        background: "rgba(0,0,0,0.3)",
        textAlign: "left",
    },

    td: {
        padding: "12px",
        borderBottom: "1px solid rgba(255,255,255,0.2)",
    }
};


export default async function UsersServer() {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await res.json();

    return (
        <div style={styles.container}>
            <h1 style={styles.heading}>Users (Server Side)</h1>

            <table style={styles.table}>
                <thead>
                    <tr>
                        <th style={styles.th}>ID</th>
                        <th style={styles.th}>Name</th>
                        <th style={styles.th}>Email</th>
                    </tr>
                </thead>

                <tbody>
                    {users.map(user => (
                        <tr key={user.id}>
                            <td style={styles.td}>{user.id}</td>
                            <td style={styles.td}>{user.name}</td>
                            <td style={styles.td}>{user.email}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}