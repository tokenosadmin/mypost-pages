import React, { Fragment, useState } from 'react' ;
import StepperPreview from "./StepperPost";
import { Tab } from '@headlessui/react';
import { Account } from "@/types/auth";
import dynamic from 'next/dynamic';
import { Google, LoadingDots } from "@/components/icons";
import { useTransactionMutation } from '@/lib/hooks/api';
import { ProfileDB } from '@/types/profile';
import { ACCOUNT_LIST_ROUTE, PROFILE_GET_ROUTE, TRANSACTION_MUTATEDB_ROUTE } from '@/lib/api/constant';
import { API_HOST, MYPOST_MOVE_PACKAGE_ID } from '@/lib/api/move';
import { useRouter } from 'next/navigation'
import { QuestionMarkCircleIcon } from '@heroicons/react/24/outline'
import Tiptap from './TipTap';
import PriceTooltip from './PriceTooltip';
import CommonStepperPost from './CommonStepperPost';


export default function TransactionStepperPost({accounts, step, onBackChange , summary, digest, session, paid, metadata, free}
    : 
    {accounts: Account[], step: number, 
        onBackChange: (newStep: number) => void, 
        summary: string, digest: string, session: any, 
        paid: string, metadata: ProfileDB, free: string}) {
    const { isLoading, user, localSession } = session;
    const router = useRouter()
    const [clicked, setClicked] = useState(false);
    const {mutateAsync: transaction, isPending: isCreating } = useTransactionMutation()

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


    const handleSubmit = async (e: any) => {
        e.preventDefault();
        setClicked(true)
        const encryptRes = await fetch('/api/encrypt', {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(paid),
        })
    
        const enpaid = await encryptRes.json();
        // console.log(enpaid.ciphertext)
        // let text = enpaid.ciphertext


        let txmetadata = await transaction({
            keyPair: localSession.ephemeralKeyPair,
            pool: metadata.profile_pool_id,
            content: enpaid.ciphertext
        })

        let text = free +  '\n' + `www.mypost.money/transaction/${ txmetadata.txDigest }`
        let slug = `${user.wallet}`;
        const response = await fetch('/api/tweet', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ text, slug }),
          });
        let tweetRes = await response.json()
        //console.log('in transaction post data ' + JSON.stringify(tweetRes.data))
       // console.log('in transaction post data ' + JSON.stringify(tweetRes.data.data.id))
        let txbody = {
            digest: txmetadata.txDigest,
            summary: summary,
            public_content: free,
            address: `${user.wallet}`,
            profile_id: metadata.profile_id,
            transaction_id: txmetadata.transaction_id,
            pool_id: txmetadata.pool_id,
            package_id: `${MYPOST_MOVE_PACKAGE_ID}`,
            post_id: tweetRes.data.data.id,
            type: 'post',
            create_at: new Date()
        }
        let tx = await fetch(`${API_HOST}${TRANSACTION_MUTATEDB_ROUTE}`, {
            method: 'POST',
            headers: {
            'Content-Type': 'application/json',
            },
            body: JSON.stringify(txbody),
        })
        router.push('/profile')
        //   if (data.success) {
        //     console.log('Tweet posted successfully:', data.data.id);
        //   } else {
        //     console.error('Failed to post tweet:', data.message);
        //   }
    }

    let submit = null
    if (paid && paid.length > 0) {
        if (clicked) {
            submit = <button
            type="button"
            className="px-6 py-2 bg-sky-400 rounded-md border justify-center items-center text-sm font-semibold text-white shadow-sm hover:bg-sky-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
                >
                    <LoadingDots/>
            </button>
            
        } else {
            submit = <button
            type="button"
            className="px-6 py-2 bg-sky-400 rounded-md border justify-center items-center text-sm font-semibold text-white shadow-sm hover:bg-sky-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
            onClick={handleSubmit}
                >
                    Submit
                </button>
        }
    } else {
        submit = <button
            type="button"
            className="px-6 py-2 bg-sky-800 disabled rounded-md border justify-center items-center text-sm font-semibold text-white shadow-sm "
                >
                   Disabled
                </button>
    }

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
            onBackChange={onBackChange} session={session} paid={paid} metadata={metadata} free={free}/>
            </div>
    )
}

