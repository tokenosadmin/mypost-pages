import { TransactionDB, TransactionDBList } from "@/types/transaction";
import { ChevronRightIcon } from '@heroicons/react/20/solid'
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { sui } from '@/lib/api/shinami';
import Image from 'next/image';
import { SUI_MIST } from '@/lib/constant';
import { trucateAddress } from "@/lib/shared/utils";
import * as Toast from '@radix-ui/react-toast';
import { ClipboardDocumentIcon } from "@heroicons/react/24/outline";


export default function TransactionItem({t, onLoadingChange} : {t: TransactionDBList, onLoadingChange: (loading: boolean) => void}) {
    const router = useRouter()
    
    const [pool, setPool] = useState<any>()
    const [open, setOpen] = useState(false);
    const timerRef = React.useRef(0);
    let price = pool?.data?.content?.fields?.price;
    if (price > 0) {
      price = (price / SUI_MIST).toFixed(4)
    }

    let timestamp = <time>{t.create_at.toString().substring(0,10)}</time>;

    let numberofBought = pool?.data?.content?.fields.number_of_bought
    let available_qty = pool?.data?.content?.fields.available_quantity
    let currentPrice = ''
    let _currentPrice = pool?.data?.content?.fields.price
    if (_currentPrice) {
        let price = parseInt(_currentPrice)
        currentPrice = ( price / SUI_MIST).toFixed(4)
    }

    useEffect(() => {
      const fetchData = async () => {
        let pooldata = await sui.getObject({
          id: t.pool_id,
          options: { showBcs: true, showContent: true, showDisplay: true, showOwner: true, showPreviousTransaction: true, showStorageRebate: true, showType: true } 
        })
        setPool(pooldata)
      }
      fetchData()
    }, [t.pool_id])

    const handleClick = () => {
      onLoadingChange(true)
      if (t.type === 'repost') {
        router.push(`/repost/${t.digest}`)
      } else if (t.type === 'reply') {
        router.push(`/reply/${t.digest}`)
      } else {
        router.push(`/transaction/${t.digest}`)
      }
      
    }

    const handleCopyClick = () => {
      navigator.clipboard.writeText(t.digest) // Write text to clipboard
        .then(() => {
          //console.log("Text copied to clipboard:", address);
          setOpen(false);
          window.clearTimeout(timerRef.current);
          timerRef.current = window.setTimeout(() => {
          setOpen(true);
        }, 100);
          //alert(address);
        })
        .catch(err => {
          console.error("Failed to copy text: ", err);
          // alert("Failed to copy text. Please try again.");
        });
  };


    return (
      <li key={t.id} className="relative flex justify-between gap-x-6 hover:bg-gray-50" onClick={handleClick}>
          <div className='flex flex-col px-3 py-2'>
            <div className="flex flex-1 gap-x-4 items-center">
              <div className='text-sm font-semibold leading-6 text-gray-900'>{trucateAddress(t.digest)}</div>
              <div className="text-sm text-sky-400 font-semibold">{t.type}</div>
              {/* <Toast.Provider swipeDirection="right">
                <button  onClick={handleCopyClick}>
                    <ClipboardDocumentIcon className="h-4 w-4 flex-none font-bold text-gray-500 hover:text-gray-800" aria-hidden="true"/>
                </button>
                <Toast.Root         
                    open={open}
                    onOpenChange={setOpen} className='fixed bottom-18 right-8 z-50 flex gap-x-2 items-center shadow-lg bg-sky-500 text-white rounded-xl'>
                    <Toast.Description className='font-bold px-2 py-1'>copied!</Toast.Description>
                    {/* <Toast.Close aria-label="Close" className='font-bold text-xl'>
                        <span aria-hidden>×</span>
                    </Toast.Close> */}
                {/* </Toast.Root>
                <Toast.Viewport />
              </Toast.Provider> */}
            </div>
            <div className='text-sm leading-relaxed text-gray-900 mt-2 break-all w-screen truncate'>
              {t.public_content}
            </div>
            <div className='flex items-center flex-1 gap-x-4'>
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
          </div>
          <div className="flex shrink-0 items-center gap-x-4">
            <ChevronRightIcon className="h-5 w-5 flex-none text-gray-400" aria-hidden="true" />
          </div>
      </li>
    )
}