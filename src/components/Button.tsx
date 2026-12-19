type buttonProps = {
    buttonText: string
    action: () => void
    disabled?: boolean
}

export default function PrimaryButton({buttonText, action}: buttonProps) {
    return (
        <button onClick={action}>{buttonText}</button>
    )
}
