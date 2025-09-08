const fromcurrency = document.getElementById("from-currency");
const tocurrency = document.getElementById("to-currency");
const amountInput = document.getElementById("amount");
const convertedInput = document.getElementById("converted");
const swap= document.getElementById("swap");

const currencies=['USD','EUR','INR','GBP','JPY','AUD','CAD'];


//populate dropdowns
currencies.forEach((currency)=>{
    const option1=document.createElement("option");
    option1.value=currency;
    option1.textContent=currency;
    fromcurrency.appendChild(option1);

    const option2=document.createElement("option");
    option2.value=currency;
    option2.textContent=currency;
    tocurrency.appendChild(option2);

});
fromcurrency.value="USD";
tocurrency.value="INR";

//fetch exachnages rates and covert

async function convertCurrency(){
    const amount=parseFloat(amountInput.value);
    const from=fromcurrency.value;
    const to=tocurrency.value;

    if(!amount || amount<=0){
        convertedInput.value="";
        return;
    }
    try{
       // const url=`https://api.exchangerate-api.com/v4/latest/${from}`;
        const res=await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`);
        const data=await res.json();
        const rate=data.rates[to];
        const converted=(amount * rate).toFixed(2);
        convertedInput.value=converted;
    }catch(err){
        convertedInput.value="Error";
        console.error("Error fetching data:",err);
    }
}
//event listeners

amountInput.addEventListener("input",convertCurrency);
fromcurrency.addEventListener("change",convertCurrency);
tocurrency.addEventListener("chnage",convertCurrency);

//swap currencies
swap.addEventListener("click",()=>{
    const temp=fromcurrency.value;
    fromcurrency.value=tocurrency.value;
    tocurrency.value=temp;
    convertCurrency();
});


//Intial conversion

convertCurrency();

