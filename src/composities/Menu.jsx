import { useState } from "react"

function Menu({ active, onChange }) {
  const menuItems = [
    "SKU Management",
    "Location Management",
    "Inventory Management",
  ];

  return (
    <div className="Navbar">
      {menuItems.map((section) => (
        <div
          key={section}
          className={active === section ? "SectionActive" : "SectionDeactive"}
          onClick={() => onChange(section)}
        >
          {section}
        </div>
      ))}
    </div>
  );
}

export default Menu

