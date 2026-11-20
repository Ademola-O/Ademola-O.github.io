/*
 * Banking demo
 * Balances are stored in pence (whole numbers) so the sums never have
 * rounding errors. The Confirm button runs one action (deposit, withdraw
 * or transfer) and refuses anything the account cannot afford.
 */
(function () {
  var bal = { current: 120000, savings: 30000 };
  var el = {
    current: document.getElementById("bal-current"),
    savings: document.getElementById("bal-savings"),
  };
  var box = {
    current: document.getElementById("box-current"),
    savings: document.getElementById("box-savings"),
  };
  var msg = document.getElementById("msg");
  function gbp(p) {
    return (
      "£" +
      (p / 100).toLocaleString("en-GB", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })
    );
  }
  function show(t) {
    msg.textContent = t;
  }
  function render(k) {
    el[k].textContent = gbp(bal[k]);
    var b = box[k];
    b.classList.remove("flash");
    void b.offsetWidth;
    b.classList.add("flash");
  }
  document.getElementById("go").addEventListener("click", function () {
    var action = document.getElementById("action").value;
    var from = document.getElementById("account").value;
    var to = from === "current" ? "savings" : "current";
    var pence = Math.round(
      parseFloat(document.getElementById("amount").value) * 100,
    );
    if (!pence || pence <= 0) {
      show("Enter an amount greater than £0.00.");
      return;
    }
    if (action === "deposit") {
      bal[from] += pence;
      render(from);
      show("Deposited " + gbp(pence) + " into " + from + ".");
      return;
    }
    if (pence > bal[from]) {
      show("Not enough funds. " + from + " has " + gbp(bal[from]) + ".");
      return;
    }
    bal[from] -= pence;
    render(from);
    if (action === "withdraw") {
      show("Withdrew " + gbp(pence) + " from " + from + ".");
      return;
    }
    bal[to] += pence;
    render(to);
    show("Moved " + gbp(pence) + " from " + from + " to " + to + ".");
  });
})();
