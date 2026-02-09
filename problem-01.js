/*function signature/sample */
function newPrice(currentPrice, discount) {
    // You have to write your code here
    if (typeof currentPrice !== "number" || typeof discount !== "number"){
        return "Invalid";
    }
    if (discount < 0 || discount > 100){
        return "Invalid";
    }
    //calculating discount 
    let discount = (currentPrice*discount)/100;
    //price calculate
    let finalPrice = currentPrice - discount;
    // discounted price with দশমিক এর পর ৩ 
    let finalamount = finalPrice.toFixed(3);
    // retun the discounted price to function
    return finalamount;
}
