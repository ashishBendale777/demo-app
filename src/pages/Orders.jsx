import { Box, CircularProgress, Tab, Tabs, Typography } from '@mui/material'
import React, { Suspense, useState } from 'react'

const Orders = () => {
  const [selectedTab, setSelectedTab] = useState(0);

  return (
    <>
      <Box>
        <Tabs value={selectedTab}
          onChange={(e, v) => setSelectedTab(v)}>
          <Tab label="Pending" />
          <Tab label="Approve" />
          <Tab label="In Transit" />
          <Tab label="Cancel" />
        </Tabs>

        <Suspense fallback={<CircularProgress />}>
          {selectedTab === 0 && <Typography variant='h4'>Pending Orders</Typography>}
          {selectedTab === 1 && <Typography variant='h4'>Approve Orders</Typography>}
          {selectedTab === 2 && <Typography variant='h4'>In trensit Orders</Typography>}
          {selectedTab === 3 && <Typography variant='h4'>Cancel Orders</Typography>}

        </Suspense>
      </Box>
    </>
  )
}

export default Orders