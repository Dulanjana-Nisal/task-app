
class CustomErrorHaddler extends Error{

    readonly status: number;
    readonly code: string;

    constructor(message: string, status: number, code: string ){
        super(message)
        this.name = new.target.name
        this.status = status
        this.code = code
    }
}

module.exports = CustomErrorHaddler;