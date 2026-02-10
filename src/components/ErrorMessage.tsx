type ErrorMessageProps = {
    error: string
}

const ErrorMessage = ({ error }: ErrorMessageProps) => {
    return (
        <p className="bg-red-600 p-2 text-white font-bold text-sm text-center">
            {error}
        </p>
    )
}

export default ErrorMessage