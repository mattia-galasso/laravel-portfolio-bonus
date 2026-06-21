import { Outlet } from "react-router"
import Navbar from "../components/Navbar"

export default function DefaultLayout() {

    return (
    <>
        {/* HEADER */}
        <header>
            <Navbar />
        </header>
        
        {/* MAIN */}
        <main>
            <Outlet />
        </main>
    </>)
}