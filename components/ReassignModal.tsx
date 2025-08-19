import {Category} from "@/types";
import {useState} from "react";

type ReassignModalProps = {
    category: Category;
    categories: Category[];
    onClose: () => void;
    onSave: (parentId: number | null) => void;
}

export const ReassignModal = ({category, categories, onSave, onClose}: ReassignModalProps) => {
    const [value, setValue] = useState<number | null>(category.parent_id);

    return (
        <div style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
            <select name="parent" id="parent_selector" onChange={(event) => setValue(event.target.value === 'null' ? null : parseInt(event.target.value))} value={value ?? 'null'}>
                <option value="null">Null</option>
                {categories.map((category) => (
                    <option key={category.id} value={category.id}>{category.name}</option>
                ))}
            </select>
            <button onClick={() => onSave(value)}>save</button>
            <button onClick={onClose}>close</button>
        </div>
    )
}