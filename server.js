require("dotenv").config()

const express = require("express")
const cookieParser = require("cookie-parser")
const createAppwrite = require("./appWritr")
const {OAuthProvider} = require("node-appwrite")

const app = express()

app.use(express.json())
app.use(cookieParser())

const PORT = process.env.PORT || 8000


app.get("/" , (req , res) => {
    res.status(200).json({message : "success"})
})



app.get("/user" , async (req , res) => {
    try {
        const sessionCookie = req.cookies.session

        if(!sessionCookie) {
            return res.status(401).json({message : "You are not authenticated please login"})
        }

        return res.json(sessionCookie)
    } catch (error) {
        return res.json(error)
    }
})


app.get("/auth" , async (req , res) => {
    try {
        const {account} = await createAppwrite("admin")

        const redirectUrl = await account.createOAuth2Token(
            OAuthProvider.Google,
            "http://localhost:5173/success",
            "http://localhost:5173/fail"

        )


        return res.status(200).json({redirectUrl})

    } catch (error) {
        return res.json(error)
    }
})

app.get("/success" , async (req , res) => {
    try {
        return res.status(200).json({message : "successfully set"})


    } catch (error) {
        return res.json(error)
    }
})



app.listen(PORT , () => {
    console.log(`Listening at ${PORT}`);
})