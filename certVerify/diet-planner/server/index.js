const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

function knapsack(items, maxCalories) {
  const n = items.length;
  const dp = Array.from({ length: n + 1 }, () =>
    Array(maxCalories + 1).fill(0)
  );

  for (let i = 1; i <= n; i++) {
    for (let w = 0; w <= maxCalories; w++) {
      if (items[i - 1].calories <= w) {
        dp[i][w] = Math.max(
          dp[i - 1][w],
          items[i - 1].nutrition +
            dp[i - 1][w - items[i - 1].calories]
        );
      } else {
        dp[i][w] = dp[i - 1][w];
      }
    }
  }

  let w = maxCalories;
  let selected = [];

  for (let i = n; i > 0; i--) {
    if (dp[i][w] !== dp[i - 1][w]) {
      selected.push(items[i - 1]);
      w -= items[i - 1].calories;
    }
  }

  return {
    maxNutrition: dp[n][maxCalories],
    selected: selected.reverse(),
  };
}

app.post("/optimize", (req, res) => {
  const { items, maxCalories } = req.body;
  res.json(knapsack(items, maxCalories));
});

app.listen(5000, () => console.log("Server running on port 5000"));