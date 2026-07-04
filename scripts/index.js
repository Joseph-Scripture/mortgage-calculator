const form = document.querySelector("#mortgage-form");

const amountInput = document.querySelector("#amount");
const termInput = document.querySelector("#term");
const rateInput = document.querySelector("#rate");

const amountError = document.querySelector(".capital_error");
const termError = document.querySelector(".term_error");
const rateError = document.querySelector(".rate_error");

const monthlyPaymentDisplay = document.querySelector(".monthly_payment");
const totalPayDisplay = document.querySelector(".total_pay");
const emptyStateContainer = document.getElementById('empty-state');
const resultsStateContainer = document.getElementById('results-state');
const resultsPanel = document.getElementById('results-panel');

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
    const p = parseFloat(amountInput.value);
    const r = parseFloat(rateInput.value) / (100 * 12);
    const n = parseInt(termInput.value) * 12;

    const checkedMortgageType = document.querySelector('input[name="mortgage_type"]:checked');
    if (!checkedMortgageType) return;

    let calculatedMonthly = 0;
    let calculatedTotal = 0;

    if (checkedMortgageType.id === 'repayment') {
        const power_computation = Math.pow(1 + r, n);
        const numerator = p * r * power_computation;
        const denominator = power_computation - 1;

        calculatedMonthly = numerator / denominator;
        calculatedTotal = calculatedMonthly * n;
    } else if (checkedMortgageType.id === 'interest-only') {
        calculatedMonthly = p * r;
        calculatedTotal = (calculatedMonthly * n) + p;
    }

    const formatter = new Intl.NumberFormat('en-GB', {
        style: 'currency',
        currency: 'GBP'
    });

    monthlyPaymentDisplay.textContent = formatter.format(calculatedMonthly);
    totalPayDisplay.textContent = formatter.format(calculatedTotal);

    // Show results panel
    emptyStateContainer.classList.add('hidden');
    resultsStateContainer.classList.remove('hidden');
    resultsPanel.classList.remove('items-center', 'justify-center');
    resultsPanel.classList.add('justify-start');
}
form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    calculateMortgage();
});

form.addEventListener('reset', () => {
    termError.textContent = '';
    rateError.textContent = '';
    amountError.textContent = '';
    monthlyPaymentDisplay.textContent = '';
    totalPayDisplay.textContent = '';

    resultsStateContainer.classList.add('hidden');
    emptyStateContainer.classList.remove('hidden');
    
    resultsPanel.classList.add('items-center', 'justify-center');
    resultsPanel.classList.remove('justify-start');
});

