    const validar = document.getElementById('validar')
    const numero_1 = document.getElementById('num1')
    const numero_2 = document.getElementById('num2')
    const resultado = document.getElementById('resultado')
    const background = document.querySelector('body')
    
    //transformando o valor em numero!
    validar.addEventListener('click',() =>{
        const num1 = Number(numero_1.value);
        const num2 = Number(numero_2.value);

        if (numero_1.value === "" || numero_2.value === ""){
            resultado.textContent = "Preencha os 2 valores!";
            return;
        }
        
        if (num1 < num2) {
            resultado.textContent = "Válido, o campo 'B' é maior que o campo 'A' ";
            
        } 
        else if (num1 > num2) {
            resultado.textContent = "Inválido, o campo 'A' é maior que o campo 'B' ";
        }else {
            resultado.textContent = "⚖️ Os dois valores são iguais.";
        }
        
        
    })