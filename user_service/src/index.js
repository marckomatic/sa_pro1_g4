const express = require('express')
const dotenv = require('dotenv')
const cors = require('cors')
const errorHandler = require('./utils/errorHandler')

dotenv.config()

const app = express()

app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
}))

app.use(express.json())

const userRoutes = require('./routes/user.routes')
const subscriptionRoutes = require('./routes/subscription.routes')
const promotionRoutes = require('./routes/promotion.routes')
const userExtraRoutes = require('./routes/userExtra.routes')

app.use('/api', userRoutes)
app.use('/api', subscriptionRoutes)
app.use('/api', promotionRoutes)
app.use('/api', userExtraRoutes)

// middleware de errores
app.use(errorHandler)

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`User service running on port ${PORT}`))