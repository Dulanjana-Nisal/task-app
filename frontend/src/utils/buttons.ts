function changeVidible(visible: boolean, setVisible: (value: boolean) => void): void {
    visible ? setVisible(false) : setVisible(true)
}

export default changeVidible

