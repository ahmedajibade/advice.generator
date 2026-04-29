let API_LINK = "https://api.adviceslip.com/advice";
let adviceNumberSpan = document.querySelector('.advice-generator__advice-number')
let adviceQuoteSlot= document.querySelector('.advice-generator__quote')
let fetchBtn = document.querySelector('button.advice-generator__btn')

let fetchNewAdvice = async () => {
    let response = await fetch(API_LINK);
    let advice = await response.json();
    return advice
};

let renderAdvice = (adviceObj) => {
    let {id, advice} = adviceObj;
    adviceNumberSpan.textContent = `ADVICE #${id}`;
    adviceQuoteSlot.textContent = advice;
};

let generateNewAdvice = async () => {
    let data = await fetchNewAdvice()
    let advice = data.slip;
    renderAdvice(advice);
};

window.addEventListener('DOMContentLoaded', () => {
    fetchBtn.addEventListener('click', generateNewAdvice)
})