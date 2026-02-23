/*
# Gate Practical question

Build an Express server with a single GET endpoint /convert.

- Accept two query parameters:
    - `amount` (numeric)
    - `currency` (either `"usd"`, `"eur"`, or `"gbp"`)
- The server should convert the given amount **to Rwandan Francs (RWF)** using predefined conversion rates stored in a JavaScript object.
- Respond with a JSON object showing the input and the converted value:
            {
            "input": { "amount": 10, "currency": "usd" },
            "convertedAmount": 13000,
            "unit": "RWF"
            }

Handle missing or invalid parameters with a 400 response and descriptive error.
*/

// //conversion middleware
// app.use((req, res) => {
// });

const express = require("express");
//server
app = express();

let conversionRates = {
  eur: 1300,
  usd: 150,
  gbp: 120,
};

//convert endpoint
app.get("/convert", (req, res) => {
  let queries = req.query;
  console.log(queries);
  let amount = Number(queries.amount);
  let currency = queries.currency;
  let convertedAmount = 0;
  let unit = "none";

  // input validation
  if (Number.isNaN(amount) || typeof amount !== "number") {
    res.status(400).json({ error: res.status, message: "invalid amount" });
  } else if (currency !== "usd" && currency !== "eur" && currency !== "gbp") {
    res.status(400).json({ error: res.status, message: "invalid currency" });
  } else {
    // conversion
    if (currency === "usd") {
      convertedAmount = amount * Number(conversionRates.usd);
    } else if (currency === "eur") {
      convertedAmount = amount * Number(conversionRates.eur);
    } else {
      convertedAmount = amount * Number(conversionRates.gbp);
    }

    // response processing
    res.json({
      input: { amount: amount, currency: currency },
      convertedAmount,
      unit: "RWF",
    });
  }
});

const port = 2000;
app.listen(port, () => {
  console.log("server running on port 2000");
});

// tesing example: "http://localhost:2000/convert/?amount=50&currency=usd"

/*
key takeways:
-------------
Difference between Number.isNaN() and the global isNaN()
The key difference lies in how they handle non-numeric inputs:

1. Number.isNaN(value): This method performs a strict check. 
It returns true only if the input value has a type of Number AND its value is NaN. 
For any other input type, it immediately returns false.

2. isNaN(value) (global function): This function is less strict as it first attempts to convert (coerce) the input value to a number. 
If the conversion results in NaN, the function returns true. 
This leads to unexpected results for some values that are "not numbers" in a general sense but do not result in the specific NaN value after coercion 
(e.g., isNaN("hello") is true, but isNaN(undefined) is also true, while isNaN(null) is false).

*/
