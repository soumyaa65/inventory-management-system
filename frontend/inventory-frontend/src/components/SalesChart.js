import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function SalesChart({ products }) {

  const categories = [...new Set(products.map(p => p.category))];

  const categoryTotals = categories.map(cat =>
    products
      .filter(p => p.category === cat)
      .reduce((sum, p) => sum + p.quantity, 0)
  );

  const data = {
    labels: categories,
    datasets: [
      {
        label: "Products by Category",
        data: categoryTotals,
        backgroundColor: "rgba(54,162,235,0.6)"
      }
    ]
  };

  return (
  <div style={{
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
  }}>
    <Bar data={data} />
  </div>
);
}

export default SalesChart;