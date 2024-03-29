import React, { useEffect } from "react"


const PriceProfile = ({impact, coefficient}: {impact: string, coefficient: string}) => {

    let data: any[] = []
    let i = 0;
    while (i < 100) {
        let price = parseFloat((i * i / (parseInt(impact) * parseInt(coefficient))).toString()).toFixed(4);
        let seq = 1;
        let item = {
            id: seq,
            folloers: i,
            price: price
        }
        data.push(item)
        seq = seq + 1
        if (i < 10 ) {
            i = i + 1;
        } else {
            i = i + 10
        }
        
    }

    return (
        <React.Fragment>
            <table className="relative mx-auto">
                <tbody className="">
                    {data && data.map((d) => 
                    <tr key={d.id} className="flex justify-between">
                        <td className="px-2">{d.folloers}</td>
                        <td className="pl-10">{d.price}</td>
                    </tr>)}
                </tbody>
            </table>
        </React.Fragment>

    )
}

export default PriceProfile