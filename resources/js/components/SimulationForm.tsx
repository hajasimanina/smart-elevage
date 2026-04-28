import {useState} from "react";
import axios from "axios";

type SimulationFormData = {
    animals: number | "";
    feed_cost: number | "";
    purchase_cost: number | "";
    sell_price: number | "";
};

type SimulationResponse = {
    id: number;
    animals: number;
    feed_cost: number;
    purchase_cost: number;
    sell_price: number;
    profit: number;
};

export default function SimulationForm() {
    const [form, setForm] = useState<SimulationFormData>({
        animals: "",
        feed_cost: "",
        purchase_cost: "",
        sell_price: "",
    });

    const [result, setResult] = useState<SimulationResponse | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const res = await axios.post<SimulationResponse>("/api/simulations", form);
        setResult(res.data);
    };

    return (
        <div style={{padding: 20}}>
            <h1>Simulateur</h1>

            <form onSubmit={handleSubmit}>
                <input
                    placeholder="Animaux"
                    onChange={e => setForm({...form, animals: Number(e.target.value)})}
                /><br/>

                <input
                    placeholder="Alimentation"
                    onChange={e => setForm({...form, feed_cost: Number(e.target.value)})}
                /><br/>

                <input
                    placeholder="Achat"
                    onChange={e => setForm({...form, purchase_cost: Number(e.target.value)})}
                /><br/>

                <input
                    placeholder="Prix vente"
                    onChange={e => setForm({...form, sell_price: Number(e.target.value)})}
                /><br/>

                <button type="submit">Calculer</button>
            </form>

            {result && <h2>Profit: {result.profit}</h2>}
        </div>
    );
}
