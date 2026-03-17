import express from 'express'

const app = express()
const port = process.env.PORT || 3000

app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173')
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

    if (req.method === 'OPTIONS') {
        return res.sendStatus(204)
    }

    next()
})

app.get('/', (req, res) => {
    res.send('Express server is running. Use /api/dadjoke for joke data.')
})

app.get('/api/dadjoke', (req, res) => {
    res.json({
        joke: "Why don't skeletons fight each other? They don't have the guts."
    })
    console.log(`Dad joke sent to client.`,new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata" })
// Output: "6:13:00 pm"
)
})

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`)
})