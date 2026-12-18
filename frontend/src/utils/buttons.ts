function changeVidible(visible: boolean, setVisible: (value: boolean) => boolean): void {
    visible ? setVisible(false) : setVisible(true)
}

export default changeVidible

