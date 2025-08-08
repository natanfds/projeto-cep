const postalCodeElement = document.getElementById("postalCode");
const resultElement = document.getElementById("result");

function getAddress(event){
    let postalCode = event.target.value;
    localStorage.setItem("cep", postalCode);
    if(postalCode.length !== 8){
        return;
    }
    let result = fetch(
        `https://viacep.com.br/ws/${postalCode}/json/`,
    )
    .then(res => res.json())
    .then(data => {
        let resultData = `
                        <p><strong>Rua:</strong> ${data.logradouro}</p>
                        <p><strong>Bairro:</strong> ${data.bairro}</p>
                        <p><strong>Cidade:</strong> ${data.localidade}</p>
                        <p><strong>Estado:</strong> ${data.uf}</p> 
        `
        localStorage.setItem("resultData", resultData);
        resultElement.innerHTML = resultData;
    }).catch(err => {
        let resultData = "Erro ao buscar endereço.";
        localStorage.setItem("resultData", resultData);
        resultElement.innerHTML = resultData;
    })
    
    return result;
}

function loadInputs(){
    let postalCode = localStorage.getItem("cep");
    if(postalCode){
        postalCodeElement.value = postalCode;
    }

    let resultData = localStorage.getItem("resultData");
    if(resultData){
        resultElement.innerHTML = resultData;
    }
}

document.addEventListener("DOMContentLoaded", loadInputs)
postalCodeElement.addEventListener("input", getAddress)