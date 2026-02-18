import { useSelector } from "react-redux";
import { AppBar, Toolbar, Typography, Avatar, Box, IconButton } from "@mui/material";
import { Notifications as NotificationsIcon } from "@mui/icons-material";

export default function Topbar() {
  const { user } = useSelector((state) => state.auth);

  return (
    <AppBar
      position="fixed"
      sx={{
        width: { md: "calc(100% - 260px)" },
        ml: { md: "260px" },
        bgcolor: "white",
        color: "text.primary",
        boxShadow: 1,
      }}
    >
      <Toolbar>
        <Box sx={{ flexGrow: 1 }} />
        <IconButton size="small" sx={{ mr: 1 }}>
          <NotificationsIcon />
        </IconButton>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Avatar sx={{ bgcolor: "primary.main", width: 32, height: 32 }}>
            {user?.name?.charAt(0)?.toUpperCase() || "U"}
          </Avatar>
          <Box sx={{ display: { xs: "none", sm: "block" } }}>
            <Typography variant="subtitle2">{user?.name || "User"}</Typography>
            <Typography variant="caption" color="text.secondary">
              {user?.role || "Guest"}
            </Typography>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
