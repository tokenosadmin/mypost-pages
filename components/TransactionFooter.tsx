import { sui } from '@/lib/api/shinami';
import { SUI_MIST } from '@/lib/constant';
import { TransactionDB } from '@/types/transaction';
import Image from 'next/image';
import React from 'react';
import { useEffect } from 'react';
import { Drawer } from 'vaul';
import PriceTable from './PriceTable';


export default function TransactionFooter ({ tx, poolData, onPoolDataChange } 
    : 
    { tx: TransactionDB, poolData: any, onPoolDataChange: (poolData: any) => void}) {

    let timestamp = <time>{tx.create_at?.toString().substring(0,10)}</time>;

    let numberofBought = poolData?.data?.content?.fields.number_of_bought
    let _currentPrice = poolData?.data?.content?.fields.price
    let available_qty = poolData?.data?.content?.fields.available_quantity
    let impact = poolData?.data?.content?.fields.param?.fields?.impact
    let quantity = poolData?.data?.content?.fields.quantity
    let currentPrice = ''
    if (_currentPrice) {
        let price = parseInt(_currentPrice)
        currentPrice = ( price / SUI_MIST).toFixed(4)
    }

    // useEffect(() => {
    //     const fetchData = async () => {
    //         let data: any = await sui.getObject({
    //             id: tx.pool_id,
    //             options: { showBcs: true, showContent: true, showDisplay: true, showOwner: true, showPreviousTransaction: true, showStorageRebate: true, showType: true } 
    //         })
    //         onPoolDataChange(data);
    //     }
    //     fetchData()
    // }, [onPoolDataChange, tx.pool_id])

    return (
    <React.Fragment>
        <div className='flex items-center justify-between mt-2'>
            <div className='text-sm text-gray-500' >
                {timestamp}
            </div>
            <div className='flex gap-x-2 mx-1 items-center'>
                    <div className='text-sky-500 text-sm font-medium leading-relaxed'>{numberofBought}</div>
                    <div className='text-sm font-semibold leading-relaxed text-gray-400'>bought</div>
            </div>
            <div className='flex gap-x-2 mx-1 items-center'>
                    <div className='text-sky-500 text-sm font-medium leading-relaxed'>{available_qty}</div>
                    <div className='text-sm font-semibold leading-relaxed text-gray-400'>left</div>
            </div>
            <div className='bg-white rounded-3xl flex items-center px-2 gap-x-2'>
                <Image src='/images/sui.png' alt='WW' width={25} height={25} className='py-1'/>
                <span className='text-center text-sky-500 text-sm font-medium leading-relaxed'>{currentPrice}</span>
            </div>
        </div>
        <Drawer.Root>
            <Drawer.Trigger className='flex flex-1 mx-auto'>
                <a className='text-sky-400 text-sm underline'>what is this ?</a>
            </Drawer.Trigger>
            <Drawer.Portal>
                <Drawer.Overlay className="fixed inset-0 bg-black/40" />
                <Drawer.Content className="bg-zinc-100 flex flex-col text-center rounded-t-[10px] h-[60%] mt-24 fixed bottom-0 left-0 right-0">
                    <div className='mt-5 text-xl font-semibold'>price = impact * constant / left </div>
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
    </React.Fragment>

    )
}