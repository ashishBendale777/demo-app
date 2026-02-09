import { AppBar, Box, Button, IconButton, Toolbar, Tooltip, Typography } from '@mui/material'
import React from 'react'
import MenuIcon from '@mui/icons-material/Menu';
import NotificationsIcon from '@mui/icons-material/Notifications';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { useNavigate } from 'react-router-dom';

const MyAppBar = () => {
    const navigate = useNavigate()

    return (
        <div>
            <AppBar>
                <Toolbar>
                    {/* LEFT SECTION */}
                    <Box display="flex" alignItems="center" flex={1}>
                        <IconButton color="inherit" edge="start">
                            <MenuIcon />
                        </IconButton>

                        <Typography variant="h6" sx={{ ml: 1 }}>
                            MyApp
                        </Typography>
                    </Box>

                    {/* CENTER SECTION */}
                    <Box

                        display="flex"
                        justifyContent="center"
                        alignItems="center"
                        flex={2}
                        gap={2}
                    >
                        <Button onClick={() => navigate("/")} color="inherit">Home</Button>
                        <Button onClick={() => navigate("/product")} color="inherit">Products</Button>
                        <Button onClick={() => navigate("/about")} color="inherit">About</Button>
                        <Button color="inherit">Settings</Button>
                        <Button onClick={() => navigate("/orders")} color='inherit'>Orders</Button>
                        <Button onClick={() => navigate("/shop")} color='inherit'>Shop</Button>
                    </Box>

                    {/* RIGHT SECTION */}
                    <Box
                        display="flex"
                        alignItems="center"
                        justifyContent="flex-end"
                        flex={1}
                        gap={1}
                    >
                        <Tooltip title="Notifications">
                            <IconButton color="inherit">
                                <NotificationsIcon />
                            </IconButton>
                        </Tooltip>

                        <Tooltip title="Profile">
                            <IconButton color="inherit">
                                <AccountCircleIcon />
                            </IconButton>
                        </Tooltip>
                    </Box>
                </Toolbar>
            </AppBar>
        </div >
    )
}

export default MyAppBar