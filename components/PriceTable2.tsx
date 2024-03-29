import React, { useEffect } from "react"


const PriceTable2 = ({qty, impact}: {qty: number, impact: number}) => {

    let data: any[] = []
    let i = qty - 1;
    while (i > 0) {
        let price = parseFloat((impact * 100 / i).toString()).toFixed(4);
        let seq = 1;
        let item = {
            id: seq,
            total_qty: qty,
            available_qty: i,
            price: price
        }
        data.push(item)
        seq = seq + 1
        if (i < 10 ) {
            i = i - 1;
        } else {
            i = i - 9
        }
        
    }

    return (
        <React.Fragment>
            <table className="relative mx-auto">
                <tbody className="">
                    {data && data.map((d) => 
                    <tr key={d.id} className="">
                        <td className="px-14">{d.total_qty}</td>
                        <td className="px-3">{d.available_qty}</td>
                        <td className="px-14">{d.price}</td>
                    </tr>)}
                </tbody>
            </table>
        </React.Fragment>

    )
}

export default PriceTable2