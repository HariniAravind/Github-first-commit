interface DatabseConnection{
    connect():void
 disconnect():void
 executeUpdate():void
}
class Dbc implements DatabseConnection
{
    connect():void
    {
        console.log("connected to DB")
    }
    disconnect():void
    {
        console.log("DB diaconnected")
    }
    executeUpdate():void
    {
        console.log("Excecuted")
    }
}
const objn6=new Dbc
objn6.connect()
objn6.disconnect()
objn6.executeUpdate()
