import { Box, Button, Card, CardActions, CardContent, CardMedia, Grid, Typography } from '@mui/material'
import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Shop = () => {
  const [productsData, setproductsData] = useState([])

  useEffect(() => {
    let fetchProducts = async () => {
      let result = await axios.get("https://dummyjson.com/products")
      console.log("RES", result.data)
      console.log("PROD", result.data.products)
      setproductsData(result.data.products)
    }

    fetchProducts()
  }, [])

  return (
    <>
      <Box>
        <Grid container spacing={3}>
          {
            productsData.map((prod) => {
              return(
                <Grid item lg={3} sm={12} md={6}>
                  <Card>
                    <CardMedia 
                      component="img"
                      src={prod.thumbnail} />
                    <CardContent>
                      <Typography variant='body1'>{prod.title}</Typography>
                      <Typography variant='body2'>{prod.price}</Typography>
                      <Typography variant='body2'>{prod.category}</Typography>
                    </CardContent>
                    <CardActions>
                        <Button>Add To Cart</Button>
                    </CardActions>
                  </Card>
                </Grid>
              )
            })
          }
        </Grid>
      </Box>
    </>
  )
}

export default Shop