const notes=[12,8,15,17,9,14,19];

const Totale=notes.reduce(function(acc,currentvalue){
    return acc+currentvalue;},0);

function moyenne(table){
        return Totale/table.length;
}

const ma_fonction=function(table){
    return table.filter((n)=>n>=10);
}


const display=()=>{    
    console.log("LA MOYENNE DES NOTES :");
    console.log(moyenne(notes));
    console.log("LES NOTES QUI RESPECTENT LA CONDITION :");
    console.log(ma_fonction(notes)); 

}


display();