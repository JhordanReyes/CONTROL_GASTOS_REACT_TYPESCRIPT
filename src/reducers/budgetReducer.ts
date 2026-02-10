import { Category, DraftExpense, Expense } from "../types"
import { v4 as uuidv4 } from "uuid"

export type BudgetActions =
    { type: "save-budget", payload: { budget: number } } |
    { type: "toggle-modal" } |
    { type: "save-expense", payload: { newExpense: DraftExpense } } |
    { type: "delete-expense", payload: { id: Expense["id"] } } |
    { type: "get-expense-by-id", payload: { id: Expense["id"] } } |
    { type: "update-expense", payload: { expense: Expense } } |
    { type: "reset-app" } |
    { type: "add-filter-category", payload: { id: Category["id"] } }

export type BudgetState = {
    budget: number
    modal: boolean
    expenses: Expense[]
    editingId: Expense["id"]
    currenttCategory: Category["id"]
}

const initialBudget = (): number => {
    const localStorageBudget = localStorage.getItem("budget")
    return localStorageBudget ? +localStorageBudget : 0
}

const initialExpenses = (): Expense[] => {
    const localStorageExpenses = localStorage.getItem("expenses")
    return localStorageExpenses ? JSON.parse(localStorageExpenses) : []
}

export const initialState: BudgetState = {
    budget: initialBudget(),
    modal: false,
    expenses: initialExpenses(),
    editingId: "",
    currenttCategory: ""
}

const createExpense = (expense: DraftExpense): Expense => {
    return {
        ...expense,
        id: uuidv4()
    }
}

export const budgetReducer = (
    state: BudgetState = initialState,
    action: BudgetActions
): BudgetState => {

    if (action.type === "save-budget") {
        return {
            ...state,
            budget: action.payload.budget
        }
    }

    if (action.type === "toggle-modal") {
        if (state.modal === true) {
            return {
                ...state,
                editingId: "",
                modal: !state.modal
            }
        }
        return {
            ...state,
            modal: !state.modal
        }
    }

    if (action.type === "save-expense") {
        const expense = createExpense(action.payload.newExpense)
        return {
            ...state,
            expenses: [...state.expenses, expense]
        }
    }

    if (action.type === "delete-expense") {
        return {
            ...state,
            expenses: state.expenses.filter(expense => expense.id !== action.payload.id)
        }
    }

    if (action.type === "get-expense-by-id") {
        return {
            ...state,
            editingId: action.payload.id,
            modal: true
        }
    }

    if (action.type === "update-expense") {
        return {
            ...state,
            expenses: state.expenses.map(ex => ex.id === action.payload.expense.id ? action.payload.expense : ex),
            editingId: ""
        }
    }

    if (action.type === "reset-app") {
        return {
            ...state,
            budget: 0,
            expenses: []
        }
    }

    if (action.type === "add-filter-category") {
        return {
            ...state,
            currenttCategory: action.payload.id
        }
    }

    return state
}