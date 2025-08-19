import mongoose from "mongoose";

type ConnectionObject = {
    isConnected?: number
}

const connection: ConnectionObject = {}

export default async function dbConnect():Promise<void> {
    if(connection.isConnected) {
        console.log('Database is already connected')
        return
    }
    const db = await mongoose.connect(process.env.MONGODB_URI || '')
    
    connection.isConnected = db.connections[0].readyState
    try {
        
    } catch (error) {
        console.log('Database connection failed with error ',error)
        process.exit(1)
    }
}   