require("dotenv").config()

const {Client , Databases , Account } = require("node-appwrite")

const createAppwriteClient = async (type , session) => {
    try {
        const {ENDPOINT , PROJECT_ID , API_KEY } = process.env
        const client  = new Client().setEndpoint(ENDPOINT).setProject(PROJECT_ID)

        if( type === "admin") {
            client.setKey(API_KEY)
        }

        if (type === "session" && session) {
            client.setSession(session)
        }

        return {
            get account () {
                return new Account(client)
            },
            get databases () {
                return new Databases(client)
            }
        }

    } catch (error) {
        console.error("Appwrite Client error", error);

    }
}

module.exports = createAppwriteClient