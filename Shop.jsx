import React, { useEffect, useState } from "react";
import { Link, Outlet } from "react-router-dom";

export default function Shop() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data));
  }, []);

  return (
    <div style={{ display: "flex" }}>
      <aside style={{ width: "25%" }}>
        <ul>
          <li>
            <Link to="">All</Link>
          </li>
          {categories.map((cat, i) => (
            <li key={i}>
              <Link to={cat}>{cat}</Link>
            </li>
          ))}
        </ul>
      </aside>
      <section style={{ width: "70%" }}>
        <Outlet />
      </section>
    </div>
  );
}
