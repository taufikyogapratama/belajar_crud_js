import {Sequalize} from "sequalize"
import db from "../config/Database.js"

const {DataTypes} = Sequalize

const User = db.define("users", {
    name: DataTypes.STRING,
    email: DataTypes.STRING,
    gender: DataTypes.STRING
}, {
    freezeTableName: true
})

export default User

(async()=>{
    await db.sync()
})()