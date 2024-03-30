import React, { Fragment, useState, useRef } from 'react' ;
import { ZkLoginSession, withZkLoginSessionRequired } from "@shinami/nextjs-zklogin/client";
import Nav from '@/components/Nav';
import { ProfileDB } from "@/types/profile";
import { useRouter } from 'next/navigation'
import { GetServerSideProps } from 'next';
import { ACCOUNT_LIST_ROUTE, FOLLOWERS_COEFFICIENT, MAXIMU_QUANTITY, PROFILE_GET_ROUTE, TRANSACTION_GET, TRANSACTION_MUTATEDB_ROUTE } from '@/lib/api/constant';
import { API_HOST } from '@/lib/api/move';
import { Account } from "@/types/auth";
import { useSession } from 'next-auth/react';
import { TransactionDB, TransactionDBList } from '@/types/transaction';
import RepostStepperPublic from '@/components/RepostStepperPublic';
import RepostStepperPaid from '@/components/RepostStepperPaid';
import RepostStepperPost from '@/components/RepostStepperPost';


export const getServerSideProps: GetServerSideProps = async (context) => {
    //console.log('in replies ' + JSON.stringify(context.query))
    const { slug, digest } = context.query as { slug: string, digest: string };
    const metadatadb = await fetch(`${API_HOST}${PROFILE_GET_ROUTE}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ slug }),
    })
    const metadata: ProfileDB = await metadatadb.json()

    const accountsdb = await fetch(`${API_HOST}${ACCOUNT_LIST_ROUTE}`, {
        method: 'POST',
        headers: {
        'Content-Type': 'application/json',
        },
        body: JSON.stringify({ slug }),
    })
    const accounts: Account[] = await accountsdb.json()

    if (accounts.length === 0) {
        return {
            redirect: {
              destination: `${API_HOST}/accountnotfound`, // Redirect destination
              permanent: true, // Temporary redirect
            },
        }
    }
    let no_of_followers = 1
    for (let i = 0; i < accounts.length; i++) {
        if (accounts[i].no_of_followers) {
            no_of_followers = no_of_followers + parseInt(accounts[i].no_of_followers)
        }
    }

    const txdb = await fetch(`${API_HOST}${TRANSACTION_GET}`, {
        method: 'POST',
        headers: {
        'Content-Type': 'application/json',
        },
        body: JSON.stringify({ digest }),
    })
    const txs = await txdb.json()
    if (!txs || txs.length === 0) {
        return {
            redirect: {
              destination: `${API_HOST}/txnotfound`, // Redirect destination
              permanent: true, // Temporary redirect
            },
        }
    }
    let tx = txs[0]

    //console.log(JSON.stringify(metadata))

    return { props: { accounts, metadata, digest, tx, no_of_followers } };
}

function Reposts({ session, accounts, metadata, digest, tx, no_of_followers} 
    :
    {session: any, accounts: Account[], metadata: ProfileDB, digest: string, tx: TransactionDBList, type: string, no_of_followers: number}) {
    const { isLoading, user, localSession } = session;
    const [step, setStep] = useState(1)
    const [summary, setSummary] = React.useState('summary');
    const [free, setFree] = React.useState('');
    const [transactionDigest, setTransactionDigest] = React.useState('');
    const [paid, setPaid] = React.useState('');
    const [quantity, setQuantity] = React.useState(MAXIMU_QUANTITY);

    const handleFreeChange = (newFree: string, limit: number) => {
        // console.log(event)
        if (newFree.length < limit) {
            setFree(newFree)
        }
        //setFree(event.target.value)
    }

    const handlePaiChange = (value: any) => {
        //console.log(value)
        setPaid(value)
    }

    const handlePublicNext = (newStep: number) => {
        setStep(newStep)
        //setStep(step + 1);
    }

    const onPaidNextChange = (newDigest: string, newStep: number) => {
        let digest = free + '<br/>' + "<a href='www.mypost.money/transaction/<transaction digest>'>transaction digest</h1>"
        setTransactionDigest(newDigest);
        setStep(newStep);
    }

    const handleBack = (newStep: number) => {
        setStep(newStep);
    }

    const handleSummaryChange = (newSummary: string) => {
        setSummary(newSummary)
    }

    const handleQuantityChange = (quantity: number) => {
        setQuantity(quantity)
    }

    let impact = 1;
    if (no_of_followers && no_of_followers > FOLLOWERS_COEFFICIENT) {
        impact = no_of_followers/FOLLOWERS_COEFFICIENT
    }

    let stepper = (
        <RepostStepperPublic free={free} handleFree={handleFreeChange} 
        step={step} handleStepChange={handlePublicNext} digest={digest}/>
    )
    if (step == 2) {
        stepper = (
            <RepostStepperPaid paid={paid} onPaidChange={handlePaiChange} 
            step={step} free={free} onBackChange={handleBack} 
            onPaidNextChange={onPaidNextChange} digest={digest}
            quantity={quantity} impact={impact} onQuantityChange={handleQuantityChange}/>
        )
    }
    if (step == 3) {
        stepper = (
            <RepostStepperPost accounts={accounts} 
            step={step} onBackChange={handleBack} 
            summary={summary} digest={digest} transactionDigest={transactionDigest}
            session={session} paid={paid} 
            metadata={metadata} free={free} tx={tx} quantity={quantity} impact={impact}/>
        )
    }

    return (
        <Nav bottomIndex={2} leftIndex={-1} user={user}>
            {stepper}
        </Nav>
    )
}


export default withZkLoginSessionRequired(Reposts);