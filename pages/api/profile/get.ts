
import prisma from "@/lib/prisma";
import type { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse) {

    // if (!session.user) {
    //     return res.status(401).json({ error: "Unauthorized" });
    // }
    console.log('in profile get api ' + req.body.slug)
    
    try {
        const profile: any = await prisma.profile.findUnique({
            where: {
                address: req.body.slug,
            }
        });
        //console.log('in profile get api ' + profile)
        res.status(200).json( profile )
      } catch (err) {
        console.log('in profile get ' + err)
        res.status(500).json({ err })
      }

}