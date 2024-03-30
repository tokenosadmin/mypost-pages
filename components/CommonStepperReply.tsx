import React, { Fragment, useState } from "react";
import { Tab } from '@headlessui/react';
import { sui } from '@/lib/api/shinami'
import { Account } from "@/types/auth";
import { ProfileDB } from "@/types/profile";
import { useReplyMutation, useTransactionMutation } from '@/lib/hooks/api';
import { API_HOST, INTERVAL_OBJECT_ID, MYPOST_MOVE_PACKAGE_ID } from "@/lib/api/move";
import { MAXIMUM_PRICE_COEFFICIENT, REPLY_MUTATEDB_ROUTE, TRANSACTION_MUTATEDB_ROUTE, TWEET_REPLY_ROUTE } from "@/lib/api/constant";
import {useRouter} from "next/router";
import { LoadingDots } from "@/components/icons";
import { TransactionDB, TransactionDBList } from "@/types/transaction";
import * as Checkbox from '@radix-ui/react-checkbox';
import { CheckIcon } from '@radix-ui/react-icons';
import { Drawer } from "vaul";
import PriceChart from "./PriceChart";
import Tiptap from "./TipTap";
import PriceTable from "./PriceTable";


export default function CommonStepperReply({accounts, digest, transactionDigest, step, onBackChange, 
    session, paid, metadata, free, tx, quantity, impact}
    : 
    {accounts: Account[], step: number, transactionDigest: string,
        onBackChange: (newStep: number) => void, 
        digest: string, session: any, 
        paid: string, metadata: ProfileDB, free: string, tx: TransactionDBList,
        quantity: number, impact: number }) {
    const { isLoading, user, localSession } = session;
    const [clicked, setClicked] = useState(false);
    const [checked, setChecked] = useState(true)
    const router = useRouter()
    //const {mutateAsync: transaction, isPending: isCreating } = useTransactionMutation()
    const {mutateAsync: reply, isPending: isCreating } = useReplyMutation()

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
        let balance = await sui.getBalance({owner: user.wallet})

        let txmetadata = await reply({
            keyPair: localSession.ephemeralKeyPair,
            pool: metadata.profile_pool_id,
            content: enpaid.ciphertext,
            impact: impact.toString(),
            quantity: quantity.toString(),
            coin_count: balance.coinObjectCount.toString(),
            transaction_digest: digest
        })

        let text = free +  '\n' + `https://mypost.money/reply/${ txmetadata.txDigest }`
        let slug = `${user.wallet}`;
        let post_id = tx.dependent_post_id
        // if (type === 'post') {
        //     post_id = tx.post_id
        // } else if (type === 'repost') {
        //     post_id = tx.repost_post_id
        // } else if (type === 'reply') {
        //     post_id = tx.reply_post_id
        // } else {
        //     post_id = tx.post_id
        // }
        //console.log('in transaction post data ' + JSON.stringify(tx))
        const response = await fetch(`${TWEET_REPLY_ROUTE}`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ text, post_id, slug }),
          });
        let tweetRes = await response.json()
        console.log('in transaction post data ' + JSON.stringify(tweetRes))
        // console.log('in transaction post data ' + JSON.stringify(tweetRes.data.data.id))
        let txbody = {
            // digest: txmetadata.txDigest,
            // summary: 'summary',
            // public_content: free,
            // address: `${user.wallet}`,
            // profile_id: metadata.profile_id,
            // transaction_id: txmetadata.transaction_id,
            // pool_id: txmetadata.pool_id,
            // package_id: `${MYPOST_MOVE_PACKAGE_ID}`,
            // post_id: tweetRes.data.data.id,
            // type: 'post',
            // create_at: new Date()

            digest: txmetadata.txDigest,
            transaction_digest: digest,
            public_content: free,
            address: `${user.wallet}`,
            profile_id: metadata.profile_id,
            reply_id: txmetadata.reply_id,
            pool_id: txmetadata.pool_id,
            package_id: `${MYPOST_MOVE_PACKAGE_ID}`,
            interval_id: `${INTERVAL_OBJECT_ID}`,
            reply_post_id: tweetRes.data.data.id,
            transaction_post_id: post_id,
            type: 'reply',
            create_at: new Date()
        }
        await fetch(`${API_HOST}${REPLY_MUTATEDB_ROUTE}`, {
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
    if (paid && paid.length > 0 && checked) {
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
            className="px-6 py-2 bg-sky-200 disabled rounded-md border justify-center items-center text-sm font-semibold text-white shadow-sm "
                >
                   Submit
                </button>
    }

    let minimum_price = parseFloat((impact * MAXIMUM_PRICE_COEFFICIENT / quantity).toString()).toFixed(4);
    let maximum_price = impact * MAXIMUM_PRICE_COEFFICIENT / 1;

    return (
    <React.Fragment>
            <div className='bg-white shadow-md rounded-xl px-2'>
                    <Tab.Group defaultIndex={0} >
                        <Tab.List className='flex flex-1 gap-x-2 mt-4'>
                            {tabs.map((tab) => (
                        <Tab as={Fragment} key={tab.id}>
                            {({ selected }) =>                         
                                <button className={ selected ? 'text-sky-400 text-normal font-bold border-b-2 border-sky-500 focus:outline-none' : 'text-gray-900 text-normal font-normal leading-relaxed' }
                                    // onClick={() => router.push(`${tab}`)}
                                >
                                {tab.name}
                                </button>
                            }
                        </Tab>
                        ))}
                    </Tab.List>
                    <Tab.Panels className='pt-2'>
                    {tabs.map((tab) => (
                        <Tab.Panel key={tab.id}>
                            {/* <div className="mt-2">
                                <label>{summary}</label>
                            </div> */}
                            <div className='mt-2 pb-2'>
                                <Tiptap content={transactionDigest} readOnly={true} onChange={undefined} />
                            </div>
                        </Tab.Panel>
                    ))}
                    </Tab.Panels>
                </Tab.Group>
            </div>
            <div className="flex gap-x-2 items-center mt-4">
                <Checkbox.Root className="border-2 border-sky-400 hover:bg-violet3 flex h-5 w-5 appearance-none items-center justify-center rounded-[4px] bg-white outline-none focus:text-sky-400" 
                defaultChecked id="c1" onCheckedChange={(checked) => setChecked(checked as boolean)}>
                    <Checkbox.Indicator className="text-violet11 text-sky-400">
                    <CheckIcon />
                    </Checkbox.Indicator>
                </Checkbox.Root>
                <label className="text-normal leading-none" htmlFor="c1">
                    I agree to post a tweet.
                </label>
                <label className='text-red-500'>*</label>
            </div>
            <div className="flex justify-around  mt-4">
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
            <div className="flex flex-col flex-1 mt-5">
                <div className="flex justify-between mt-28 px-4 mb-16">
                    <button type="button" 
                        className="px-4 py-2 bg-white rounded-md border border-gray-300 justify-center items-center gap-2.5 inline-flex text-sm font-semibold leading-6 text-gray-900"
                        onClick={() => onBackChange(step - 1)}
                    >
                        Back
                    </button>
                    {/* <button
                        type="button"
                        className="px-6 py-2 bg-sky-400 rounded-md border justify-center items-center text-sm font-semibold text-white shadow-sm hover:bg-sky-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
                        onClick={handleSubmit}
                    >
                        {submit}
                    </button> */}
                    {submit}
                </div>
            </div>
        </React.Fragment>
    )
}