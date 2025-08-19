import {Category} from "@/types";
import {useState} from "react";

type CategoryItemProps = {
    category: Category;
    categories: Category[];
    onReassign: (category: Category) => void;
}

export const CategoryItem = ({ category, categories, onReassign }: CategoryItemProps) => {
    const children = categories.filter((c) => c.parent_id === category.id);
    const [expanded, setExpanded] = useState(false);
    return (
        <li>
            <span onClick={() => onReassign(category)}>{category.name}</span>
            {children.length > 0 && (
                <button onClick={() => setExpanded((prev) => !prev)}>
                    {expanded ? "−" : "+"}
                </button>
            )}
            {expanded && children.length > 0 && (
                <ul>
                    {children.map((child) => (
                        <CategoryItem
                            key={child.id}
                            category={child}
                            categories={categories}
                            onReassign={onReassign}
                        />
                    ))}
                </ul>
            )}
        </li>
    )
}