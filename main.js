let bevanda;
do{
    bevanda = Number(prompt(`Scegli la tua bevanda: \n 1 - Acqua \n 2 - Cola Cola \n 3 - Birra`))
    switch(bevanda){
        case 1:
            console.log(`è stata selezionata l'acqua`);
        break;
        case 2:
            console.log(`è stata selezionata la cola cola`);
        break;
        case 3:
            console.log(`è stata selezionata la birra`);
        break;
        case typeof bevanda != 'number':
            console.log(`scelta non valida`);
        break;
        default:
            console.log(`scelta non valida`);
        break;
            
    }}while(bevanda != 1 && bevanda != 2 && bevanda != 3);