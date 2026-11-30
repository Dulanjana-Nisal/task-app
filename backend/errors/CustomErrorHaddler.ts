class CustomErrorHaddler extends Error{
    constructor(message: string){
        super(message)
    }
}

module.exports = CustomErrorHaddler;