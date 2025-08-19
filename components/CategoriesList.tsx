import {Category} from "@/types";
import {CategoryItem} from "@/components/CategoryItem";

type CategoriesListProps = {
    categories: Category[];
    onReassign: (category: Category) => void;
}

export const CategoriesList = ({ categories, onReassign }: CategoriesListProps) => (
    <ul>
        {categories.filter((c) => c.parent_id === null).map((node) => (
            <CategoryItem
                key={node.id}
                category={node}
                categories={categories}
                onReassign={onReassign}
            />
        ))}
    </ul>
)