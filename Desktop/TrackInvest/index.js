
    const form = document.getElementById('investmentForm');
    const resultArea = document.getElementById('resultArea');
    const outDate = document.getElementById('outDate');
    const outFiatName = document.getElementById('outFiatName');
    const outFiatPrice = document.getElementById('outFiatPrice');
    const outInvestmentCost = document.getElementById('outInvestmentCost');
    const outPriceChange = document.getElementById('outPriceChange');
    const outTotalInvestments = document.getElementById('outTotalInvestments');
    const outProjectedGains = document.getElementById('outProjectedGains');




        function addRow(data) {
  const tableBody = document.getElementById("tableBody");

  const row = document.createElement("tr");

  row.innerHTML = `
    <td>${data.date}</td>
    <td>${data.fiatName}</td>
    <td>${data.fiatPrice}</td>
    <td>${data.investmentCost}</td>
    <td>${data.priceChange}</td>
    <td>${data.totalInvestments}</td>
    <td>${data.projectedGains}</td>
  `;

  tableBody.appendChild(row);
}

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      const dateValue = document.getElementById('date').value;
      const fiatType = document.getElementById('fiatType').value.trim();
      const fiatPrice = parseFloat(document.getElementById('fiatPrice').value);
      const investmentCost = parseFloat(document.getElementById('investmentCost').value);

      if (!dateValue || !fiatType || isNaN(fiatPrice) || isNaN(investmentCost)) {
        return;
      }

      const formattedPrice = fiatPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      const formattedCost = investmentCost.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

      const priceChange = ((fiatPrice - 1) * 100).toFixed(2); // placeholder calculation
      const totalInvestments = investmentCost;
      const projectedChange = (investmentCost * (priceChange / 100)).toFixed(2);
      const projectedLabel = projectedChange >= 0 ? `Gain ₱${Number(projectedChange).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : `Loss ₱${Math.abs(projectedChange).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

       
  // 👉 get values from your output spans (after calculation)

const data = {
  date: dateValue,
  fiatName: fiatType,
  fiatPrice: formattedPrice,
  investmentCost: formattedCost,
  priceChange: priceChange + "%",
  totalInvestments: formattedCost,
  projectedGains: projectedLabel
};


  addRow(data);
  form.reset();
});
 