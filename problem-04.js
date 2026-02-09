function gonoVote(array) {
    //array checking
    if (!Array.isArray(array)){
        return "Invalid";
    }

    // ha na count
    let countHa = 0;
    let countNa = 0;
    for (let x = 0; x < array.length; x++){
        if (array[x] === "ha"){
            countHa++;
        } else if (array[x] === "na"){
            countNa++;
        }

    }
    // true false or equal return
    if (countHa>countNa){
        return true;
    } else if (countHa === countNa){
        return "equal";
    } else {
        return false;
    }
}
