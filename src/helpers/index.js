const formatearDinero = (valor) => {
    const formatter = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    });
    return formatter.format(valor)
}

const calcularTotalPagar = (cantidad, plazo) => {

    let total;
  
    //Mayor cantidad menor interes
    if(cantidad < 250) {
      total = cantidad * 1.5;
  
    } else if(cantidad >= 250 && cantidad < 500) {
      total = cantidad * 1.4;
  
    } else if(cantidad >= 500 && cantidad < 750) {
      total = cantidad * 1.3;
  
    } else {
      total = cantidad * 1.2;
    }
  
    //Calcular el plazo
    if(plazo === 6) {
      total *= 1.1;
  
    } else if (plazo === 12) {
      total *= 1.2;
      
    } else {
      total *= 1.3;
    } 
    return total;
  
  }

export {
    formatearDinero,
    calcularTotalPagar
}