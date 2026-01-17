import { Button, Typography } from "@mui/material"
import { useState } from "react"

const Home = () => {
  const frinedsName = ["Ashish","Pawanr","Sam"]
  const [count, setCount] = useState(0)

  //define functions
  let increment = () => {
    setCount(count + 1)
  }
  let decrement = () => {
    setCount(count - 1)

  }
  return (
    <>
      <Button onClick={() => decrement()} variant="contained">-</Button>
      <Typography variant="h1">
        {count} - {frinedsName[count]}
      </Typography>
      <Button onClick={() => increment()} variant="contained">+</Button>

    </>
  )
}

export default Home