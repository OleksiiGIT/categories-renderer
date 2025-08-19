// Category type mirroring the database schema
export type Category = {
    id: number;
    name: string;
    description: string;
    parent_id: number | null;
};