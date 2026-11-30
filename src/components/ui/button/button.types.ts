
export type ButtonProps = {
    type: 'button' | 'submit' | 'reset',
    children?: React.ReactNode,
    classList?: string[],
    disabled?: boolean,
    testID?: string,
    onPress?: () => void
}