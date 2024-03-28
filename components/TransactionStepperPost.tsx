import React, { Fragment, useState } from 'react' ;
import StepperPreview from "./StepperPost";
import { sui } from '@/lib/api/shinami'
import { Account } from "@/types/auth";
import { Google, LoadingDots } from "@/components/icons";
import { useTransactionMutation } from '@/lib/hooks/api';
import { ProfileDB } from '@/types/profile';
import { ACCOUNT_LIST_ROUTE, PROFILE_GET_ROUTE, TRANSACTION_MUTATEDB_ROUTE } from '@/lib/api/constant';
import { API_HOST, INTERVAL_OBJECT_ID, MYPOST_MOVE_PACKAGE_ID } from '@/lib/api/move';
import { useRouter } from 'next/navigation'
import { QuestionMarkCircleIcon } from '@heroicons/react/24/outline'
import Tiptap from './TipTap';
import PriceTooltip from './PriceTooltip';
import CommonStepperPost from './CommonStepperPost';


export default function TransactionStepperPost({accounts, step, onBackChange , summary, digest, session, paid, metadata, free, quantity, impact}
    : 
    {accounts: Account[], step: number, 
        onBackChange: (newStep: number) => void, 
        summary: string, digest: string, session: any, 
        paid: string, metadata: ProfileDB, free: string, quantity: number, impact: number}) {

    let tabs: any[] = [];
    accounts.map((a) => {
        let id = 1;
        let tab = {
            id: id,
            name: a.provider
        }
        tabs.push(tab)
        id = id + 1;
    })


    return (
        <div className='px-2'>
                 <StepperPreview/>
                 {/* <div className="grid grid-cols-6 mt-2"> */}
                     {/* <div className="col-start-1 col-end-7">
                         <label htmlFor="summary" className="block text-base font-bold leading-6 text-gray-900">
                             Summary
                         </label>
                         <div className="mt-2">
                             <label>{summary}</label>
                         </div>
                     </div> */}
                 {/* </div> */}
                 <CommonStepperPost accounts={accounts} transactionDigest={digest} step={step} 
                onBackChange={onBackChange} session={session} paid={paid} metadata={metadata} free={free} impact={impact} quantity={quantity}/>
            </div>
    )
}

