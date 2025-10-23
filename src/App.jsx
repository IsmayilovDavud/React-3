import { useState } from "react"
import Menu from "./composities/Menu"
import Products from "./composities/Products"
import MainPage from "./composities/MainPage"
import Locations from "./composities/Locations"
import InvBalance from "./composities/InvBalance"

function App() {

    const [activeSection, setActiveSection] = useState("Main Page");

    return (
        <>
            <Menu active={activeSection} onChange={setActiveSection} />
            {activeSection === "Main Page" && <MainPage />}
            {activeSection === "SKU Management" && <Products />}
            {activeSection === "Location Management" && <Locations />}
            {activeSection === "Inventory Management" && <InvBalance />}
        </>)
}

export default App

