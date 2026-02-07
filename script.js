const amountInput = document.getElementById("amount");
const termInput = document.getElementById("term");
const rateInput = document.getElementById("rate");

const repaymentRadio = document.getElementById("repayment");
const interestOnlyRadio = document.getElementById("interest-only");

const calculateBtn = document.getElementById("calculate");

const emptyState = document.querySelector(".empty-state");
const placeholder = document.querySelector(".placeholder");
const resultsOutput = document.querySelector(".results-output");
const monthlyResult = document.querySelector(".monthly-result");
const totalResult = document.querySelector(".total-result");

const errorMsg = document.querySelector(".error");
const clearAllBtn = document.getElementById("clearAll");

console.log("monthlyResult:",monthlyResult);
console.log("totalResult:",totalResult);

calculateBtn.addEventListener("click", () => {
    
    console.log("Button clicked");

    console.log("Amount:",amountInput.value);
    console.log("Term:",termInput.value);
    console.log("Rate:",rateInput.value);

    if (interestOnlyRadio.checked) {
        console.log("Type: Repayment");
    }

    if (interestOnlyRadio.checked) {
        console.log("Type: Interest Only");
    }

    const amount = Number(amountInput.value);
    const years = Number(termInput.value);
    const rate = Number(rateInput.value);

    console.log(amount, years, rate);

    if (!amount||!years||!rate) {
        errorMsg.classList.remove("hidden");
        return;
    }

    errorMsg.classList.add("hidden");

    const monthlyRate = rate/100/12;
    const totalMonths = years * 12;

    let monthlyPayment;

    if(repaymentRadio.checked) {
      monthlyPayment =
      (amount * monthlyRate) /
      (1-Math.pow(1 + monthlyRate, -totalMonths));
    }

    if (interestOnlyRadio.checked) {
       monthlyPayment = amount * monthlyRate;
    }

    console.log("Monthly Payment:", monthlyPayment.toFixed(2));

    placeholder.classList.add("hidden");
    resultsOutput.classList.remove("hidden");

    monthlyResult.textContent = "$" + monthlyPayment.toFixed(2);

    const totalPayment = monthlyPayment * totalMonths;
    totalResult.textContent = "$" + totalPayment.toFixed(2);

    clearAllBtn.addEventListener("click", function(e){
        e.preventDefault();

        amountInput.value = "";
        termInput.value = "";
        rateInput.value = "";

        repaymentRadio.checked = true;
        interestOnlyRadio.checked = false;

        resultsOutput.classList.add("hidden");
        emptyState.classList.remove("hidden");
    });


});

