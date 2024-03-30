import React, { useState } from "react";
import { Drawer } from "vaul";
import TipTap from "./TipTap";
import * as Slider from '@radix-ui/react-slider';
import PriceTable from "./PriceTable";
import { MAXIMUM_PRICE_COEFFICIENT } from "@/lib/api/constant";
// import Tiptap2 from "./TipTap2";


export default function CommonStepperPaid({paid, onPaidChange, step, onBackChange, onPaidNextChange, free, impact, quantity, onQuantityChange}
    : {
        paid: string, onPaidChange: (newPaid: any) => void, 
        step: number, onBackChange: (newStep: number) => void,
        onPaidNextChange: (newDigest: string, newStep: number) => void,
        free: string , impact: number, quantity: number,
        onQuantityChange: (newQuantity: number) => void
    }) {

    let paidContent = free + '<br/>'  + 'paid content' 

    let button = null
    if (paid && paid.length > 0) {
        button = <button
                    type="button"
                    className="px-6 py-2 bg-sky-400 rounded-md border justify-center items-center text-sm font-semibold text-white shadow-sm hover:bg-sky-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
                    onClick={() => onPaidNextChange(paidContent, step + 1)}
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
    
    let minimum_price = parseFloat((impact * MAXIMUM_PRICE_COEFFICIENT / quantity).toString()).toFixed(4);
    let maximum_price = impact * MAXIMUM_PRICE_COEFFICIENT / 1;
    return (
        <React.Fragment>
            <div className='flex gap-x-2 mt-2'>
                    <label htmlFor="content" className="block text-base font-bold leading-6 text-gray-900">
                    Paid Content
                    </label>
                    <label className='text-red-500'>*</label>
            </div>
            <div className='mt-2'>
                <TipTap content={paid} readOnly={false} onChange={(value: any) => onPaidChange(value)}/>
            </div>
            <Slider.Root
                className="relative flex items-center select-none touch-none w-3/4 h-5 mt-2 mx-auto"
                defaultValue={[1000]}
                min={1}
                max={1000}
                step={1}
                onValueChange={(value) => {
                    onQuantityChange(value[0])
                }}
            >
                <Slider.Track className="bg-sky-200 relative grow rounded-full h-[3px] px-10">
                    <Slider.Range className="absolute bg-sky-500 rounded-full h-full" />
                </Slider.Track>
                <Slider.Thumb
                    className="block w-4 h-4 bg-white shadow-[0_2px_10px] shadow-blackA4 rounded-[10px] hover:bg-violet3 focus:outline-none"
                    aria-label="Volume"
                />
            </Slider.Root>
            <div className="flex justify-around mt-4">
                <div className="text-base flex gap-x-2">
                    <span className="font-bold">Total Quantities</span>
                    <span className="text-sky-400 font-medium">{quantity}</span>
                </div>
                <Drawer.Root>
                    <Drawer.Trigger className=''>
                        <a className='text-sky-400 text-sm underline'>LEARN MORE</a>
                    </Drawer.Trigger>
                    <Drawer.Portal>
                        <Drawer.Overlay className="fixed inset-0 bg-black/40" />
                        <Drawer.Content className="bg-zinc-100 flex flex-col text-center rounded-t-[10px] h-[60%] mt-24 fixed bottom-0 left-0 right-0">
                            <div className='mt-5 text-xl font-semibold'>price = impact * constant / number of available access quantities</div>
                            <div className='mt-2 text-sm font-normal text-gray-800'><span className="font-semibold">impact</span> = number of followers in socail media / 1000</div>
                            <div className='mt-2 text-sm font-normal  text-gray-800'><span className="font-semibold">constant</span> is adjustable value between 1 and 100</div>
                            <div className="flex relative justify-center mt-5 font-bold text-base">
                                    <div className="px-2">Total Qty</div>
                                    <div className="px-2">Availabe Qty</div>
                                    <div className="px-2">Price in SUI</div>
                                </div>
                            <div className='overflow-auto mb-20 mt-2'>
                                <PriceTable impact={impact} qty={quantity}/>
                            </div>
                        </Drawer.Content>
                    </Drawer.Portal>
                </Drawer.Root>
            </div>
            <div className="flex justify-around mt-4">
                <div>
                    <div className="tex-base font-bold">Minimum Price</div>
                    <div className="text-sky-400 font-mediums">{minimum_price}</div>
                </div>
                <div>
                    <div className="tex-base font-bold">Maximum Price</div>
                    <div className="text-sky-400 font-mediums">{maximum_price}</div>
                </div>
            </div>
            <div className="flex justify-between mt-28 px-4 mb-16">
                <button type="button" 
                    className="px-4 py-2 bg-white rounded-md border border-gray-300 justify-center items-center gap-2.5 inline-flex text-sm font-semibold leading-6 text-gray-900"
                    onClick={() => onBackChange(step - 1)}
                >
                    Back
                </button>
                {button}
            </div>
        </React.Fragment>
    )
}

