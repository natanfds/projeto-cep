function checkPostalCode(postalCode) {
    const regex = /^[0-9]{5}-[0-9]{3}$/;
    return regex.test(postalCode);   
}

async function getAddress(postalCode){
    let result = fetch( `https://viacep.com.br/ws/${postalCode}/json/` )
    .then(response => [response.json(), undefined])
    .catch(error => [undefined, error]);
    
    return result;
}