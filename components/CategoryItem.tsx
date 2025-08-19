import {Category} from "@/types";
import {useState} from "react";

type CategoryItemProps = {
    category: Category,
    subCategories: Category[];
    categories: Category[];
}

export const CategoryItem = ({ category, subCategories, categories }: CategoryItemProps) => {
    const [open, setOpen] = useState(false);
    return (
        <div>
            <span>{category.name}</span>
            {subCategories.length !== 0 && <button onClick={() => setOpen(!open)}>open/close</button>}
            {subCategories.length !== 0 && open && (
                <ol>
                    {subCategories.map((category) => (
                        <li key={category.id} style={{listStyle: 'none'}}>
                            <CategoryItem category={category} categories={categories} subCategories={categories.filter(c => c.parent_id === category.id)} />
                        </li>
                    ))}
                </ol>
            )}
        </div>
    )
}