import { useRef, useState } from "react";
import styles from "./App.module.css";

export default function App() {
    const [items, setItems] = useState([]);
    const [itemName, setItemName] = useState("");
    const [editingIndex, setEditingIndex] = useState(null);
    const itemInput = useRef(null);
    const isEditing = editingIndex !== null;

    function handleSubmit(event) {
        event.preventDefault();
        const name = itemName.trim();
        if (!name) return;

        if (isEditing) {
            setItems((list) =>
                list.map((item, index) => index === editingIndex ? name : item),
            );
        } else {
            setItems((list) => [...list, name]);
        }

        setEditingIndex(null);
        setItemName("");
        itemInput.current.focus();
    }

    function editItem(index) {
        setItemName(items[index]);
        setEditingIndex(index);
        itemInput.current.focus();
    }

    function removeItem(index) {
        setItems((list) => list.filter((_, itemIndex) => itemIndex !== index));

        if (index === editingIndex) {
            setEditingIndex(null);
            setItemName("");
        } else if (isEditing && index < editingIndex) {
            setEditingIndex(editingIndex - 1);
        }
    }

    return (
        <main className={styles.page}>
            <h1>Controle de Itens</h1>

            <div className={styles.panel}>
                <form onSubmit={handleSubmit}>
                    <label htmlFor="item-name">Nome do item</label>
                    <div className={styles.controls}>
                        <input
                            id="item-name"
                            ref={itemInput}
                            value={itemName}
                            onChange={(event) => setItemName(event.target.value)}
                            autoComplete="off"
                            required
                        />
                        <button type="submit">
                            {isEditing ? "Salvar" : "Adicionar"}
                        </button>
                    </div>
                </form>

                {items.length === 0 && <p>Nenhum item cadastrado.</p>}

                <ul role="list">
                    {items.map((item, index) => (
                        <li key={index} data-editing={index === editingIndex}>
                            <span>{item}</span>
                            <div className={styles.controls}>
                                <button type="button" onClick={() => editItem(index)}>
                                    Atualizar
                                </button>
                                <button type="button" onClick={() => removeItem(index)}>
                                    Remover
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </main>
    );
}
