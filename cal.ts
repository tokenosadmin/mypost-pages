
function cal() {
    let bought = 1;
    let price = 0
    let quantity = 100
    while (bought < quantity) {
        let remaining = quantity - bought
        //let coefficient = remaining / bought;
        //console.log('coefficient ' + coefficient)
       // price = price + remaining * (1 / quantity)
       price = 1000 / remaining
        console.log('bought ' + bought + ' price ' + price)
        bought = bought + 1;
    }
}
cal()