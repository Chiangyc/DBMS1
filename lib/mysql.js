/* /lib/mysql.js */
import mysql2 from "mysql2/promise";

const access = {
  user: "root", // write your username
<<<<<<< HEAD
  password: "root1234", // write your password
=======
  password: "Toby0208", // write your password
>>>>>>> 6c44116 (SmartRent project)
  database: "RentalSystem", // write your database
};
const mysqlConnectionPool = mysql2.createPool(access);

export default mysqlConnectionPool;

