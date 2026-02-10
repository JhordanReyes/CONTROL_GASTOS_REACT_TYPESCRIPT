import { categories } from "../data/categories"
import DatePicker from "react-date-picker"
import "react-date-picker/dist/DatePicker.css"
import "react-calendar/dist/Calendar.css"
import { useEffect, useState } from "react"
import { DraftExpense, Value } from "../types"
import ErrorMessage from "./ErrorMessage"
import useBudget from "../hooks/useBudget"

const initialExpenseState = {
    amount: 0,
    expenseName: "",
    category: "",
    date: new Date()
}

const ExpenseForm = () => {

    const [expense, setExpense] = useState<DraftExpense>(initialExpenseState)
    const [previousAmount, setPreviousAmount] = useState(0)

    const { state, dispatch, remainingBudget } = useBudget()

    const [error, setError] = useState("")

    useEffect(() => {
        if (state.editingId) {
            const editingExpense = state.expenses.filter(ex => ex.id === state.editingId)[0]
            setExpense(editingExpense)
            setPreviousAmount(editingExpense.amount)
        }
    }, [state.editingId])


    const handleChange = (e: React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<HTMLSelectElement>) => {
        const { name, value } = e.target
        const isAmountField = ["amount"].includes(name)
        setExpense({
            ...expense,
            [name]: isAmountField ? +value : value
        })
    }

    const handleChangeDate = (value: Value) => {
        setExpense({
            ...expense,
            date: value
        })
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (Object.values(expense).includes("")) {
            setError("Todos los cambios son obligatorios")
            return
        }

        if ((expense.amount - previousAmount) > remainingBudget) {
            setError("Ese gasto se sale del presupuesto")
            return
        }

        if (state.editingId) {
            dispatch({ type: "update-expense", payload: { expense: { id: state.editingId, ...expense } } })
        } else {
            dispatch({ type: "save-expense", payload: { newExpense: expense } })
        }

        setExpense(initialExpenseState)
        dispatch({ type: "toggle-modal" })
        setPreviousAmount(0)
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            <legend className="uppercase text-center text-2xl font-black border-b-4 border-blue-500 py-2"
            >{state.editingId ? "Guardar Cambios" : "Nuevo Gasto"}</legend>

            {error && <ErrorMessage error={error} />}

            <div className="flex flex-col gap-2">
                <label
                    htmlFor="expenseName"
                    className="text-xl"
                >Nombre Gasto:</label>
                <input
                    type="text"
                    id="expenseName"
                    placeholder="Añade el Nombre del gasto"
                    className="bg-slate-100 p-2"
                    name="expenseName"
                    value={expense.expenseName}
                    onChange={handleChange}
                />
            </div>

            <div className="flex flex-col gap-2">
                <label
                    htmlFor="amount"
                    className="text-xl"
                >Cantidad:</label>
                <input
                    type="number"
                    id="amount"
                    placeholder="Añade la Cantidad del gasto: ej. 300"
                    className="bg-slate-100 p-2"
                    name="amount"
                    value={expense.amount}
                    onChange={handleChange}
                />
            </div>

            <div className="flex flex-col gap-2">
                <label
                    htmlFor="category"
                    className="text-xl"
                >Categoría:</label>
                <select
                    id="amount"
                    className="bg-slate-100 p-2"
                    name="category"
                    value={expense.category}
                    onChange={handleChange}
                >
                    <option value="">-- Seleccione --</option>
                    {
                        categories.map(category => (
                            <option
                                key={category.id}
                                value={category.id}
                            >{category.name}</option>
                        ))
                    }
                </select>
            </div>

            <div className="flex flex-col gap-2">
                <label
                    htmlFor="amount"
                    className="text-xl"
                >Fecha Gasto:</label>
                <DatePicker
                    className="bg-slate-100 p-2 border-0"
                    value={expense.date}
                    onChange={handleChangeDate}
                />
            </div>

            <input
                type="submit"
                className="bg-blue-600 cursor-pointer w-full p-2 text-white uppercase font-bold rounded-lg"
                value={state.editingId ? "Guardar Cambios" : "Registrar Gasto"}
            />
        </form>
    )
}

export default ExpenseForm