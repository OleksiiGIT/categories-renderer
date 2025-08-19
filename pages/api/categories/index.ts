// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from "next";
import {pool} from "@/config";
import {Category} from "@/types";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Category[] | { error: string }>,
) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET']);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
  try {
    const result = await pool.query<Category>('SELECT * FROM categories');
    return res.status(200).json(result.rows);
  } catch (error) {
    console.error('DB query error:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}
