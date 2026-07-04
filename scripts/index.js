const form = document.querySelector("#mortgage-form");

const amountInput = document.querySelector("#amount");
const termInput = document.querySelector("#term");
const rateInput = document.querySelector("#rate");

const amountError = document.querySelector(".capital_error");
const termError = document.querySelector(".term_error");
const rateError = document.querySelector(".rate_error");

const monthlyPaymentDisplay = document.querySelector(".monthly_payment");
const totalPayDisplay = document.querySelector(".total_pay");

const currencyFormatter = new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
});

function validateForm() {
    let valid = true;

    amountError.textContent = "";
    termError.textContent = "";
    rateError.textContent = "";

    const amount = parseFloat(amountInput.value);
    const term = parseFloat(termInput.value);
    const rate = parseFloat(rateInput.value);

    if (isNaN(amount) || amount <= 0) {
        amountError.textContent = "Enter a valid mortgage amount.";
        valid = false;
    }

    if (isNaN(term) || term <= 0) {
        termError.textContent = "Enter a valid mortgage term.";
        valid = false;
    }

    if (isNaN(rate) || rate < 0) {
        rateError.textContent = "Enter a valid interest rate.";
        valid = false;
    }

    return valid;
}

function calculateMortgage() {
    const principal = parseFloat(amountInput.value);
    const years = parseFloat(termInput.value);
    const annualRate = parseFloat(rateInput.value);

    const monthlyRate = annualRate / 100 / 12;
    const numberOfPayments = years * 12;

    const mortgageType = document.querySelector(
        'input[name="mortgage_type"]:checked'
    );

    let monthlyPayment;
    let totalPayment;

    if (mortgageType.id === "repayment") {
        if (monthlyRate === 0) {
            monthlyPayment = principal / numberOfPayments;
        } else {
            const power = (1 + monthlyRate) ** numberOfPayments;

            monthlyPayment =
                (principal * monthlyRate * power) /
                (power - 1);
        }

        totalPayment = monthlyPayment * numberOfPayments;
    } else {
        // Interest Only
        monthlyPayment = principal * monthlyRate;
        totalPayment =
            monthlyPayment * numberOfPayments + principal;
    }

    monthlyPaymentDisplay.textContent =
        currencyFormatter.format(monthlyPayment);

    totalPayDisplay.textContent =
        currencyFormatter.format(totalPayment);
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    calculateMortgage();
});

form.addEventListener("reset", () => {
    amountError.textContent = "";
    termError.textContent = "";
    rateError.textContent = "";

    monthlyPaymentDisplay.textContent = "";
    totalPayDisplay.textContent = "";
});