import { AppBar, Drawer, Divider, Box, IconButton, Toolbar, Typography, List, ListItem, ListItemButton, ListItemText } from '@mui/material';
import React, { useState } from 'react'
import MenuIcon from "@mui/icons-material/Menu";

const drawerWidth = 340;

const DrawerLayout = () => {

    const [mobileOpen, setMobileOpen] = useState(false);

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    const drawer = (
        <div>
            <Toolbar>
                <Typography variant="h6">My App</Typography>
            </Toolbar>
            <Divider />
            <List>
                {[
                    { text: "Home", icon: "" },
                    { text: "Dashboard", icon: "" },
                    { text: "Settings", icon: "" },
                ].map((item) => (
                    <ListItem key={item.text} disablePadding>
                        <ListItemButton>
                            {/* <ListItemIcon>{item.icon}</ListItemIcon> */}
                            <ListItemText primary={item.text} />
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>
        </div>
    );

    return (
        <>
            <Box sx={{ display: "flex" }}>

                {/* AppBar */}
                <AppBar
                    position="fixed"
                    sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}
                >
                    <Toolbar>
                        <IconButton
                            color="inherit"
                            edge="start"
                            onClick={handleDrawerToggle}
                            sx={{ mr: 2 }}
                        >
                            <MenuIcon />
                        </IconButton>
                        <Typography variant="h6" noWrap>
                            MUI AppBar + Drawer
                        </Typography>
                    </Toolbar>
                </AppBar>

                {/* Drawer */}
                <Drawer
                    variant="temporary"
                    open={mobileOpen}
                    onClose={handleDrawerToggle}
                    ModalProps={{ keepMounted: true }}
                    sx={{
                        "& .MuiDrawer-paper": {
                            width: drawerWidth,
                        },
                    }}
                >
                    {drawer}
                </Drawer>

                {/* Main Content */}
                <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
                    <Toolbar />
                    <Typography paragraph>
                        This is your main content area.
                    </Typography>
                </Box>
            </Box>
        </>
    )
}

export default DrawerLayout