import {CategoriesList} from "@/components/CategoriesList";
import {useState} from "react";
import {ReassignModal} from "@/components/ReassignModal";
import axios from "axios";
import {Category} from "@/types";
import {useMutation, useQuery} from "@tanstack/react-query";
import {queryClient} from "@/pages/_app";

const useCategoriesQuery = () => useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
        const response = await axios.get('/api/categories');
        return response.data;
    },
    refetchOnWindowFocus: false,
})

const useUpdateParentIdMutation = () => useMutation({
    mutationFn: async ({categoryId, parentId}: {categoryId: number, parentId: number | null}) => {
        const response = await axios.patch(`/api/categories/${categoryId}/parent`, { parent_id: parentId });
        return response.data;
    },
    onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['categories'] });
    },
    onError: (error) => {
        console.error('Failed to update category:', error);
    }
})

export const CategoriesContainer = () => {
    const { data: categories = [] } = useCategoriesQuery();
    const { mutateAsync: updateParentId } = useUpdateParentIdMutation();
    const [selectedCategory, setSelectedCategory] = useState<Category | undefined>();

    const handleSave = async (parentId: number | null) => {
        if (selectedCategory && parentId !== selectedCategory.id) {
            try {
                await updateParentId({
                    categoryId: selectedCategory.id,
                    parentId: parentId
                })
                setSelectedCategory(undefined);
                alert('Updated category successfully');
            } catch (error) {
                console.error('Failed to update category:', error);
            }
        }
    }

    return (
        <div style={{position: 'relative'}}>
            <CategoriesList categories={categories} onReassign={(category) => setSelectedCategory(category)} />
            {
                selectedCategory && (
                    <ReassignModal
                        category={selectedCategory}
                        onSave={handleSave}
                        categories={categories}
                        onClose={() => setSelectedCategory(undefined)}
                    />
                )
            }
        </div>
    )
}