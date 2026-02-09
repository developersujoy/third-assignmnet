/*function signature/sample */
function finalScore(omr) {
    // converting to numbers
    let right = Number(omr.right);
    let wrong = Number(omr.wrong);
    let skip = Number(omr.skip);

    //if not object then return invalid
    if (typeof omr !== "Object" || omr === null) {
        return "Invalid";
    } else if (isNaN(right) || isNaN(wrong) || isNaN(skip)){
        return "Invalid"
    }

    
    // যদি right + wrong + skip এর যোগফল ১০০ না হয়, তবে আউটপুট হিসেবে Invalid রিটার্ন করতে হবে।
    let total = right + wrong + skip;
    if (total < 100 ){
        return "Invalid"
    }
    //calculating marks
    let obtainmarks = (right*1)-(wrong*0.5);
    // return marks
    return Math.round(obtainmarks);
}
