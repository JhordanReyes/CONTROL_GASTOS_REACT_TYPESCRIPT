import { useMemo } from "react"
import useBudget from "../hooks/useBudget"
import ExpenseDetail from "./ExpenseDetail"

const ExpenseList = () => {

    const { state } = useBudget()

    const filteredExpenses = useMemo(() => state.currenttCategory ? state.expenses.filter(ex => ex.category === state.currenttCategory) : state.expenses, [state.expenses, state.currenttCategory])

    const isEmpty = useMemo(() => filteredExpenses.length === 0, [state.expenses, state.currenttCategory])

    return (
        <div className="mt-10 bg-white shadow-lg rounded-lg p-10">
            {isEmpty
                ? <p className="text-gray-600 text-2xl font-bold">No Hay Gastos</p>
                :
                <>
                    <p className="text-gray-600 text-2xl font-bold my-5">Listado de Gastos</p>
                    {filteredExpenses.map(expense => (
                        <ExpenseDetail
                            key={expense.id}
                            expense={expense}
                        />
                    ))}
                </>
            }
        </div>
    )
}

export default ExpenseList