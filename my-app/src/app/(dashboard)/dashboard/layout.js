// import Sidebar from "../../../../components/Sidebar"

// export default function DashboardLayout({ children }) {
//     return (
//         <div style={{display:"flex", minHeight: "100vh"}}>
//            <aside style={{width:"200px",height:"520px",
//              background:"linear-gradient(135deg, #ff5e00, #3a3a6a)"
//              ,color: "white"}}>
//            <p>Dashboard Menu</p></aside>

//            <main style={{margin: "50px"}}>
//             {children}
//            </main>

//         </div>

//     )
// }



import Sidebar from "../../components/Sidebar"


export default function DashboardLayout({ children }) {
    return (
        <div style={{ display: "flex", minHeight: "100vh" }}>

            <Sidebar />

            <main style={{
                flex: 1,
                padding: "30px",
                background: "linear-gradient(135deg, #ff5e00, #3a3a6a)"
                , color: "white"
            }}
            >
                {children}
            </main>
        </div>

    )
}
