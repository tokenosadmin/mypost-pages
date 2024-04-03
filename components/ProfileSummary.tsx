import React, { Fragment, useState, useRef, useEffect } from 'react' ;
import { ChevronRightIcon, CalendarDaysIcon, InformationCircleIcon} from '@heroicons/react/20/solid'
import { useRouter } from 'next/navigation'
import Image from 'next/image';
import { ProfileMetadataCreated, ProfileDB, ProfileData } from "@/types/profile";
import { API_HOST, GLOBAL_OBJECT_ID } from '@/lib/api/move';
import { ACCOUNT_LIST_ROUTE, FOLLOW_CHECK_ROUTE, PROFILE_GET_ROUTE } from '@/lib/api/constant';
import { Account } from '@/types/auth';
import { SUI_MIST } from '@/lib/constant';
import axios from 'axios';
import { sui } from '@/lib/api/shinami';
import { useFollowMutation, useUnfollowMutation } from '@/lib/hooks/api';
import { FollowData } from '@/types/follow';
import { ClipboardDocumentIcon, EllipsisVerticalIcon, ArrowRightCircleIcon } from '@heroicons/react/24/outline';
import { Drawer } from 'vaul';
import { trucateAddress } from '@/lib/shared/utils';
import * as Toast from '@radix-ui/react-toast';
import ProfileTooltip from './ProfileTooltip';
import PriceChart from './PriceChart';
import { ArrowTopRightIcon } from '@radix-ui/react-icons';
import PriceProfile from './PriceProfile';


export default function ProfileSummary({ followingpdb, accounts, session , slug,  onLoadingChange}: 
    {followingpdb: ProfileDB, accounts: Account[], session: any, slug: string, onLoadingChange: (loading: boolean) => void, }) {
    const [following, setFollowing] = useState(false)
    let empty: any = {}
    const [followdata, setFollowdata] = useState<FollowData>(empty)
    const [followConfirm, setFollowConfirm] = useState(false)
    const [unFollowConfirm, setUnFollowConfirm] = useState(false)
    const [pool, setPool] = useState<any>({})
    const [followerpoc, setFollowerpoc] = useState<any>({})
    const [followingpoc, setFollowingpoc] = useState<any>({})
    const [open, setOpen] = useState(false);
    const timerRef = React.useRef(0);
    const [followerpdb, setFolloerpdb] = useState<any>({})
    const {mutateAsync: follow, isPending: isFollowCreating } = useFollowMutation();
    const {mutateAsync: unfollow, isPending: isUnfollowCreating } = useUnfollowMutation();
    const { isLoading, user, localSession } = session;
    const router = useRouter();
    let following_address = followingpdb.address
    let follower_address = user.wallet
    let current_user = user.wallet
    //let followermeta = {}
    let followers = ''
    let followings = ''
    let price = ''
    let avatar = ''
    let username = ''
    let bio = ''
    let impact = ''
    let coefficient = ''
    if (pool) {
        followers = pool?.data?.content?.fields?.no_of_followers
        followings = pool?.data?.content?.fields?.no_of_followings
        price = pool?.data?.content?.fields?.price
        if (price) {
            price = (parseInt(price) / SUI_MIST).toFixed(4)
        }
        impact = pool?.data?.content?.fields?.param?.fields.impact
        coefficient = pool?.data?.content?.fields?.param?.fields.coefficient
    }

    if (followingpoc) {
        avatar = followingpoc?.data?.content?.fields?.avatar
        username = followingpoc?.data?.content?.fields?.name
        bio = followingpoc?.data?.content?.fields?.bio
    }

    let timestamp = <time>{followingpdb?.create_at?.toString().substring(0,10)}</time>;
    let icons : string[] = [];
    if (accounts && accounts.length > 0) {
        accounts.map((a) => {
            switch (a.provider) {
                case 'twitter':
                    icons.push('/images/twitter.png');
                // defaut:
                //     icons.push('/images/twitter.png');
            }
        })
    }

    let boughtPrice = ''
    if (followdata) {
        //console.log('in transaction access ' + JSON.stringify(access.price))
        let price = parseInt(followdata.price)
        boughtPrice = ( price / SUI_MIST).toFixed(4)
    }
    let _lastPrice = pool?.data?.content?.fields.last_price
    let lastPrice = ''
    if (_lastPrice) {
        let price = parseInt(_lastPrice)
        lastPrice = ( price / SUI_MIST).toFixed(4)
    }
    let _currentPrice = pool?.data?.content?.fields.price
    let currentPrice = ''
    if (_currentPrice) {
        let price = parseInt(_currentPrice)
        currentPrice = ( price / SUI_MIST).toFixed(4)
    }
    let budgetPrice = ''
    if (_currentPrice) {
        let price = parseInt(_currentPrice) * 2
        budgetPrice = ( price / SUI_MIST).toFixed(4)
    }

    const handleCopyClick = () => {
        navigator.clipboard.writeText(following_address) // Write text to clipboard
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

    useEffect(() => {
        const getData = async () => {
            //console.log('in my transaction ' + currentPage)
            axios
                .post(`${API_HOST}${FOLLOW_CHECK_ROUTE}`, { follower: follower_address,  following: following_address })
                .then((res) =>{
                    if (res.data && res.data.length > 0) {
                        setFollowing(true)
                        setFollowdata(res.data[0])
                    }  
                })
                .catch((err) => console.log(err));
            //console.log('in profile summary ' + JSON.stringify(followingmeta))
            const profilepool: any = await sui.getObject({
                    id: followingpdb.profile_pool_id,
                    options: { showBcs: true, showContent: true, showDisplay: true, showOwner: true, showPreviousTransaction: true, showStorageRebate: true, showType: true } 
            })
            if (profilepool) {
                setPool(profilepool)
            }

            let followerBody = {
                slug: follower_address
            }
            const followerProfileDB = await fetch(`${API_HOST}${PROFILE_GET_ROUTE}`, {
                method: 'POST',
                headers: {
                'Content-Type': 'application/json',
                },
                body: JSON.stringify(followerBody),
            })
            const followerpdb : ProfileDB = await followerProfileDB.json();
            if (followerpdb) {
                setFolloerpdb(followerpdb)
                const followerp: any = await sui.getObject({
                    id: followerpdb.profile_id,
                    options: { showBcs: true, showContent: true, showDisplay: true, showOwner: true, showPreviousTransaction: true, showStorageRebate: true, showType: true } 
                })
                if (followerp) {
                    setFollowerpoc(followerp)
                }
            }
            const followingp: any = await sui.getObject({
                id: followingpdb.profile_id,
                options: { showBcs: true, showContent: true, showDisplay: true, showOwner: true, showPreviousTransaction: true, showStorageRebate: true, showType: true } 
            })
            if (followingp) {
                setFollowingpoc(followingp)
            }
            //}
        } 
        getData()
    }, [follower_address, followingpdb.profile_id, followingpdb.profile_pool_id, following_address])

    const handleEdit = async () => {
        const followerp: any = await sui.getObject({
            id: followerpdb.profile_id,
            options: { showBcs: true, showContent: true, showDisplay: true, showOwner: true, showPreviousTransaction: true, showStorageRebate: true, showType: true } 
        })
        if (followerp) {
            setFollowerpoc(followerp)
        }
        let followingBody = {
            slug: following_address
        }
    }

    const handleUnFollowConfirm = async () => {
        onLoadingChange(true)
        console.log('in profile summary ' + JSON.stringify(followdata))
        let followMeta = await unfollow({
            keyPair: localSession.ephemeralKeyPair,
            protocol_destination: user.wallet,
            //global: followdata.global_id,
            global: `${GLOBAL_OBJECT_ID}`,
            interval: followdata.interval_id,
            my_profile: followerpdb.profile_id,
            following_pool: followingpdb.profile_pool_id,
            follower_pool: followerpdb.profile_pool_id
        })
        setFollowing(false)
        let empty: any = {}
        setFollowdata(empty)
        const profilepool: any = await sui.getObject({
            id: followingpdb.profile_pool_id,
            options: { showBcs: true, showContent: true, showDisplay: true, showOwner: true, showPreviousTransaction: true, showStorageRebate: true, showType: true } 
        })
        if (profilepool) {
            setPool(profilepool)
        }
        setUnFollowConfirm(false)
        onLoadingChange(false)
        //router.push(`/profile/${user.wallet}`)
    }

    const handleFollowConfirm = async () => {
        onLoadingChange(true)
        let balance = await sui.getBalance({owner: user.wallet})
        //console.log(JSON.stringify(balance))
        //console.log(price)
        if (parseInt(balance.totalBalance) < parseInt(price)) {
            console.log('Insufficient Balance');
            // set notification insufficient balance
           // setInbalance(true)
        } else {
            console.log('in profile summary ' + JSON.stringify(followdata))
            let followMeta = await follow({
                keyPair: localSession.ephemeralKeyPair,
                price: pool?.data?.content?.fields.price,
                budget: pool?.data?.content?.fields.price,
                coin_count: balance.coinObjectCount.toString(),
                //global: followdata.global_id,
                global: `${GLOBAL_OBJECT_ID}`,
                my_profile: followerpdb.profile_id,
                following_pool: followingpdb.profile_pool_id,
                follower_pool: followerpdb.profile_pool_id
            })
            let checkBody = {
                follower: follower_address,  
                following: following_address
            }
            const followCheckDB = await fetch(`${API_HOST}${FOLLOW_CHECK_ROUTE}`, {
                method: 'POST',
                headers: {
                'Content-Type': 'application/json',
                },
                body: JSON.stringify(checkBody),
            })
            const followCheck : FollowData[] = await followCheckDB.json();
            if (followCheck.length > 0) {
                //console.log('in transaction access check ' + JSON.stringify(accessCheck))
                setFollowing(true)
                setFollowdata(followCheck[0])
            }
            const profilepool: any = await sui.getObject({
                id: followingpdb.profile_pool_id,
                options: { showBcs: true, showContent: true, showDisplay: true, showOwner: true, showPreviousTransaction: true, showStorageRebate: true, showType: true } 
            })
            if (profilepool) {
                setPool(profilepool)
            }

            // const followingProfileDB = await fetch(`${API_HOST}${PROFILE_GET_ROUTE}`, {
            //     method: 'POST',
            //     headers: {
            //     'Content-Type': 'application/json',
            //     },
            //     body: JSON.stringify(followingBody),
            // })
            // const followingpdb : ProfileMedata = await followingProfileDB.json();
            //if (followingpdb) {
            const followingp: any = await sui.getObject({
                id: followingpdb.profile_id,
                options: { showBcs: true, showContent: true, showDisplay: true, showOwner: true, showPreviousTransaction: true, showStorageRebate: true, showType: true } 
            })
            if (followingp) {
                setFollowingpoc(followingp)
            }
            //}
        }
        setFollowConfirm(false)
        onLoadingChange(false)
        //router.push(`/profile/${user.wallet}`)
    }       
    let action = (<Drawer.Root>
                    <Drawer.Trigger>
                        <div className='bg-sky-400 rounded-3xl py-1 px-2' onClick={() => setUnFollowConfirm(true)}>
                            <span className='text-center text-white text-normal font-semibold leading-relaxed px-2 py-2'>Unfollow</span>
                        </div>
                    </Drawer.Trigger>
                    <Drawer.Portal> 
                        <Drawer.Overlay className="fixed inset-0 bg-black/40" />
                        <Drawer.Content className="bg-white flex rounded-t-[10px] h-[40%] fixed bottom-0 left-0 right-0">
                            <div className='p-4 w-screen bg-white'>
                                <div className="flex flex-1 gap-x-2 mt-5 justify-evenly">
                                    <div>
                                        <div className='text-lg font-semibold leading-relaxed'>bought price</div>
                                        <div className="flex items-center gap-x-2 mt-2">
                                            <Image src='/images/sui.png' alt='SUI' width={25} height={25} className=''/>
                                            <div className="text-center text-sky-500 text-base font-medium leading-relaxed">{boughtPrice}</div>
                                        </div>
                                    </div>
                                    <div>
                                        <div className='text-lg font-semibold leading-relaxed'>sell price</div>
                                        <div className="flex items-center gap-x-2 mt-2">
                                            <Image src='/images/sui.png' alt='SUI' width={25} height={25} className=''/>
                                            <div className="text-center text-sky-500 text-base font-medium leading-relaxed">{lastPrice}</div>
                                        </div>
                                    </div>
                                </div>
                                <button className='bg-sky-500 rounded-3xl w-full hover:bg-sky-800 mt-5 py-2'
                                onClick={handleUnFollowConfirm}
                                >
                                    <span className='text-white text-lg font-semibold'>Confirm</span>
                                </button>
                            </div>
                        </Drawer.Content>
                    </Drawer.Portal>
                </Drawer.Root>)
    if (current_user === following_address) {
        action = <button className='bg-sky-200 rounded-3xl py-1 px-2' onClick={handleEdit}>
                    <span className='text-center text-white text-normal font-semibold leading-relaxed px-2 py-2'>Edit</span>
                </button>
    } else {
        if (!following) {
            action = 
                <Drawer.Root>
                    <Drawer.Trigger>
                            {/* <div className='bg-sky-400 rounded-3xl px-2 hover:bg-sky-800' onClick={() => setBuyConfirm(true)}>
                                <span className='text-center text-white text-normal font-semibold leading-relaxed px-2 py-2'>Buy</span>
                            </div> */}
                            <div className='bg-sky-400 rounded-3xl py-1 px-2' onClick={ () => setFollowConfirm(true) }>
                            <span className='text-center text-white text-normal font-semibold leading-relaxed px-2 py-2'>Follow</span>
                        </div>
                    </Drawer.Trigger>
                    <Drawer.Portal>
                        <Drawer.Overlay className="fixed inset-0 bg-black/40" />
                        <Drawer.Content className="bg-white flex rounded-t-[10px] h-[50%] fixed bottom-0 left-0 right-0">
                            <div className='p-4 w-screen bg-white'>
                                <div className="flex flex-1 gap-x-2 mt-5 justify-evenly">
                                    <div>
                                        <div className='text-lg font-semibold leading-relaxed'>current price</div>
                                        <div className="flex items-center gap-x-2 mt-2">
                                            <Image src='/images/sui.png' alt='SUI' width={25} height={25} className=''/>
                                            <div className="text-center text-sky-500 text-base font-medium leading-relaxed">{currentPrice}</div>
                                        </div>
                                    </div>
                                    <div>
                                        <div className='text-lg font-semibold leading-relaxed'>budget price</div>
                                        <div className="flex items-center gap-x-2 mt-2">
                                            <Image src='/images/sui.png' alt='SUI' width={25} height={25} className=''/>
                                            <div className="text-center text-sky-500 text-base font-medium leading-relaxed">{budgetPrice}</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-x-2 px-5 mt-5">
                                    <InformationCircleIcon className="w-8 h-8 text-sky-500"/>
                                    <div className="text-sky-500">set a budget price in order to buy successfully</div>
                                </div>
                                <button className='bg-sky-500 rounded-3xl w-full hover:bg-sky-800 mt-2 py-2'
                                onClick={handleFollowConfirm}
                                >
                                    <span className='text-white text-lg font-semibold'>Confirm</span>
                                </button>
                            </div>
                        </Drawer.Content>
                    </Drawer.Portal>
                </Drawer.Root>
        }
    }

    return (
        <div className='px-2'>
            <div className='flex justify-between items-center'>
                <div>
                    <div className='w-20 h-20 rounded-full border-white p-2'>
                        <Image src={avatar} alt='WW' width={100} height={100} className='rounded-full border-white'/>
                    </div>
                </div>
                <div className='flex items-center'>
                    <div>
                        {action}
                    </div>
                    <EllipsisVerticalIcon className='w-6 h-6 text-gray-600'/>
                </div>
            </div>
            <div className='mt-2 text-gray-900 text-base font-black leading-relaxed'>{username}</div>
            <div className='flex gap-x-2 items-center'>
                <div className='text-gray-500 text-xs font-normal leading-relaxed'>{trucateAddress(following_address)}</div>
                <Toast.Provider swipeDirection="right">
                    <button  onClick={handleCopyClick}>
                        <ClipboardDocumentIcon className="h-4 w-4 flex-none font-bold text-gray-500 hover:text-gray-800" aria-hidden="true"/>
                    </button>
                    <Toast.Root         
                        open={open}
                        onOpenChange={setOpen} className='fixed bottom-18 right-8 z-50 flex gap-x-2 items-center shadow-lg bg-sky-500 text-white rounded-xl'>
                        <Toast.Description className='font-bold px-2 py-1'>copied!</Toast.Description>
                        <Toast.Close aria-label="Close" className='font-bold text-xl'>
                            <span aria-hidden>×</span>
                        </Toast.Close>
                    </Toast.Root>
                    <Toast.Viewport />
                </Toast.Provider>
            </div>

            <div className='flex justify-between'>
                <div>
                <div className='text-sm font-normal leading-relaxed break-words'>{bio}</div>
                    <div className='flex flex-1 gap-x-1 items-center mt-2'>
                        <CalendarDaysIcon className='w-6 h-6'/>
                        <div className='text-neutral-600 text-sm font-normal leading-normal'>Joined <time>{timestamp}</time></div>
                    </div>
                    <div className='flex flex-1 gap-x-8 mt-2'>
                        <div className='flex gap-x-2'>
                            <span className='text-gray-900 text-sm font-black leading-loose'>{followings}</span>
                            <span className='text-neutral-600 text-sm font-normal leading-loose'>following</span>
                        </div>
                        <div className='flex gap-x-2'>
                            <span className='text-gray-900 text-sm font-black leading-loose'>{followers}</span>
                            <span className='text-neutral-600 text-sm font-normal leading-loose'>followers</span>
                        </div>
                    </div>
                </div>
                <div className='flex py-3 flex-col items-center px-2'>
                    <button className='rounded-3xl flex items-center py-1' onClick={() => router.push(`/follow/${following_address}`)}>
                        <Image src='/images/sui.png' alt='WW' width={25} height={25} className='mr-2'/>
                        <span className='text-center text-base font-medium leading-relaxed text-sky-400'>{price}</span>
                        <ChevronRightIcon className='w-5 h-5 text-gray-500'/>
                    </button>
                    <Drawer.Root>
                        <Drawer.Trigger className=''>
                        <a className='text-sky-400 text-sm underline'>LEARN MORE</a>
                        </Drawer.Trigger>
                        <Drawer.Portal>
                            <Drawer.Overlay className="fixed inset-0 bg-black/40" />
                            <Drawer.Content className="bg-zinc-100 flex flex-col text-center rounded-t-[10px] h-[60%] mt-24 fixed bottom-0 left-0 right-0">
                            <div className='mt-5 text-xl font-semibold'>price = followers ² / impact * constant </div>
                            <div className='mt-2 text-sm font-normal text-gray-800'><span className="font-semibold">impact</span> = number of followers in socail media / 1000</div>
                            <div className='mt-2 text-sm font-normal  text-gray-800'><span className="font-semibold">constant</span> is adjustable value between 1 and 100</div>
                            <div className="flex relative justify-center mt-5 font-bold text-base">
                                    <div className="px-2">Followers</div>
                                    <div className="px-2">Price in SUI</div>
                                </div>
                            <div className='overflow-auto mb-20 mt-2'>
                                <PriceProfile impact={impact} coefficient={coefficient}/>
                            </div>
                        </Drawer.Content>
                        </Drawer.Portal>
                    </Drawer.Root>
                </div>
            </div>
        </div>
    )
}

// {/* <div className="flex -space-x-0.5">
// <dt className="sr-only">Accounts</dt>
// {icons.map((a) => (
//     <dd key={a}>
//         {/* <img
//             className="h-8 w-8 rounded-full bg-gray-50 ring-2 ring-white hover:w-10 hover:h-10"
//             src={a.imageUrl}
//             alt={a.name}
//         /> */}
//         {/* <button className=''> */}
//         <Image src={a} alt='WW' width={20} height={20} className='h-10 w-10'/>
//         {/* </button> */}
//         {/* {a} */}
//     </dd> */}
// ))}  
// </div>