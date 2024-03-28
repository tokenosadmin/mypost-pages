import React, { Fragment, useState, useRef } from 'react' ;
import StepperPaid from '@/components/StepperPaid';
import { useRouter } from 'next/navigation'
import Tiptap from './TipTap';
import PriceTooltip from './PriceTooltip';
import CommonStepperPaid from './CommonStepperPaid';


export default function TransactionStepperPaid({paid, onPaidChange, step, onBackChange, onPaidNextChange, free, quantity, impact, onQuantityChange}
     : {paid: string, onPaidChange: (newPaid: any) => void, 
        step: number, onBackChange: (newStep: number) => void,
        onPaidNextChange: (newDigest: string, newStep: number) => void,
        free: string, quantity: number, impact: number,
        onQuantityChange: (newQuantity: number) => void
    }) {

    let digest = free + '<br/>' + '<h1>' + 'paid content' + '</h1>'

    let button = null
    if (paid && paid.length > 0) {
        button = <button
                    type="button"
                    className="px-6 py-2 bg-sky-400 rounded-md border justify-center items-center text-sm font-semibold text-white shadow-sm hover:bg-sky-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
                    onClick={() => onPaidNextChange(digest, step + 1)}
                >
                    Next
                </button>
    } else {
                button = <button
                type="button"
                className="px-6 py-2 bg-sky-200 disabled rounded-md border justify-center items-center text-sm font-semibold text-white shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
                // onClick={() => handleStepChange(step + 1)}
                >
                    Next
                </button>
    }

    return (
        <div className='px-2'>
        <StepperPaid/>
        <CommonStepperPaid paid={paid} onPaidChange={onPaidChange} step={step} 
        onBackChange={onBackChange} onPaidNextChange={onPaidNextChange} free={free} impact={impact} quantity={quantity} onQuantityChange={onQuantityChange}/>
    </div>
    )
}