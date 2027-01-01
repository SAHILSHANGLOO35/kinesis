import express from "express"
import cors from "cors"

export const app = express()

const PORT = process.env.PORT || 8001

app.use(cors())
app.use(express.json())

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Kinesis API is running!",
  })
})

app.listen(PORT, () => {
  console.log(`Kinesis API running on PORT: ${PORT}`)
})
