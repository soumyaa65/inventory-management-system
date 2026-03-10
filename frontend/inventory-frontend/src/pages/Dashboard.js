import React, { useEffect, useState } from "react";
import { Grid } from "@mui/material";

import ProductTable from "../components/ProductTable";
import StatsCards from "../components/StatsCards";
import SalesChart from "../components/SalesChart";
import API from "../services/api";

function Dashboard() {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    API.get("/products")
      .then(res => setProducts(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>

      <h1 style={{ marginBottom: "30px" }}>
        Inventory Management Dashboard
      </h1>

      {/* Stats Cards */}
      <StatsCards products={products} />

      {/* Chart + Table Layout */}
      <Grid container spacing={3} style={{ marginTop: "20px" }}>

        <Grid item xs={12} md={6}>
          <SalesChart products={products} />
        </Grid>

        <Grid item xs={12} md={6}>
          <ProductTable />
        </Grid>

      </Grid>

    </div>
  );
}

export default Dashboard;