import { Card, CardContent, Typography, Grid } from "@mui/material";

function StatsCards({ products }) {

  const totalProducts = products.length;

  const totalStock = products.reduce(
    (sum, product) => sum + product.quantity,
    0
  );

  const totalValue = products.reduce(
    (sum, product) => sum + (product.price * product.quantity),
    0
  );

  return (
    <Grid container spacing={3} style={{ marginBottom: "20px" }}>

      <Grid item xs={4}>
        <Card>
          <CardContent>
            <Typography variant="h6">Total Products</Typography>
            <Typography variant="h4">{totalProducts}</Typography>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={4}>
        <Card>
          <CardContent>
            <Typography variant="h6">Total Stock</Typography>
            <Typography variant="h4">{totalStock}</Typography>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={4}>
        <Card>
          <CardContent>
            <Typography variant="h6">Inventory Value</Typography>
            <Typography variant="h4">₹{totalValue}</Typography>
          </CardContent>
        </Card>
      </Grid>

    </Grid>
  );
}

export default StatsCards;