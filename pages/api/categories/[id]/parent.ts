// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from "next";
import {Category} from "@/types";
import {pool} from "@/config";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse<Category | { error: string }>,
) {
    if (req.method !== 'PATCH') {
        res.setHeader('Allow', ['GET']);
        return res.status(405).end(`Method ${req.method} Not Allowed`);
    }
    try {
        const { id } = req.query;
        const { parent_id } = req.body;

        if (!id || Array.isArray(id)) {
            return res.status(400).json({ error: 'Category ID must be provided.' });
        }

        if (parent_id === undefined) {
            return res.status(400).json({ error: 'A parent_id must be provided in the body.' });
        }

        const result = await pool.query(
            'UPDATE categories SET parent_id = $1 WHERE id = $2',
            [parent_id, id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({ error: 'Category not found.' });
        }

        const updatedCategory: Category = result.rows[0];
        return res.status(200).json(updatedCategory);
    } catch (error) {
        console.error('DB query error:', error);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
}
