import { Sequalize } from "sequalize"

const db = new Sequalize("crud_db", "root", "", {
    host: "127.0.0.1",
    dialect: "mysql"
})

export default db