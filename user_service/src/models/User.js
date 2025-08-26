const pool = require('../config/db')

// obtener todos los usuarios
exports.getAllUsers = async () => {
    const [rows] = await pool.query("select * from users")
    return rows;
}

// obtener usuario por ID
exports.getUserId = async (id) => {
    const [rows] = await pool.query("select * from users where id = ?", [id])
    return rows[0];
}

// crear usuario
exports.createUser = async (data) => {
    const {
        first_name,
        last_name,
        email,
        phone,
        department,
        city,
        address,
        birthdate,
        sex,
        avatar_url, 
        password
    } = data

    const [result] = await pool.query(
        `insert into users
         (first_name, last_name, email, phone, department, city, address, birthdate, sex, avatar_url, password)
         values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
         [first_name, last_name, email, phone, department, city, address, birthdate, sex, avatar_url, password]
    )

    return { id: result.insertId, ...data }
}


exports.validateUser = async (email, password) => {

    const [result] = await pool.query(
        `select * from users
         where email = ? and password = ?`,
         [email, password]
    )
    return result;
}

// actualizar usuario
exports.updateUser = async (id, data) => {
    const fields = []
    const values = []

    for (let key in data) {
        fields.push(`${key} = ?`)
        values.push(data[key])
    }

    const [result] = await pool.query(
        `update users set ${fields.join(", ")} where id = ?`,
        [...values, id]
    )

    return { id, ...data }
}

// eliminar usuario
exports.deleteUser = async (id) => {
    await pool.query("delete from users where id = ?", [id])
    return { id }
}