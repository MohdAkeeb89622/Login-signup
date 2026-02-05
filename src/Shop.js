import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import AppBar from "@material-ui/core/AppBar";
import Toolbar from "@material-ui/core/Toolbar";
import Typography from "@material-ui/core/Typography";
import IconButton from "@material-ui/core/IconButton";
import MenuItem from "@material-ui/core/MenuItem";
import Menu from "@material-ui/core/Menu";
import Avatar from "@material-ui/core/Avatar";
import CardMedia from "@material-ui/core/CardMedia";
import Card from "@material-ui/core/Card";
import CardContent from "@material-ui/core/CardContent";
import { useNavigate } from "react-router-dom";
import Button from "@material-ui/core/Button";
import { useEffect, useState } from "react";
import Paper from "@material-ui/core/Paper";
import Grid from "@material-ui/core/Grid";
const useStyles = makeStyles((theme) => ({
  root: {
    flexGrow: 1,
  },
  menuButton: {
    marginRight: theme.spacing(2),
  },
  title: {
    flexGrow: 1,
  },
  large: {
    width: theme.spacing(20),
    height: theme.spacing(20),
  },
}));

export default function Profile() {
  const classes = useStyles();
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("user");
    navigate("/Signin");
  };
  const [product, setUsers] = useState([]);

  useEffect(() => {
    var requestOptions = {
      method: "GET",
      redirect: "follow",
    };

    fetch("https://fakestoreapi.com/products", requestOptions)
      .then((response) => response.text())
      .then((result) => {
        console.log(result);
        setUsers(JSON.parse(result));
      });
  }, [product.id]);

  return (
    <>
      <div className={classes.root}>
        <AppBar position="static">
          <Toolbar>
            <Typography variant="h6" className={classes.title}>
              Shop
            </Typography>
            <div>
              <IconButton onClick={handleMenu} color="inherit">
                {/* <Avatar src={user.avatar} />   */}

                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  color="error"
                  className={classes.submit}
                  onClick={handleLogout}
                >
                  Logout
                </Button>
              </IconButton>
              <Menu
                id="menu-appbar"
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
              >
                <MenuItem onClick={handleLogout}>Logout</MenuItem>
              </Menu>
            </div>
          </Toolbar>
        </AppBar>
        <Card className={classes.root} variant="outlined">
          <CardContent></CardContent>
        </Card>

        <Grid item xs={12} md={3} component={Paper} elevation={6} square>
          {product.map((ele) => {
            return (
              <Card sx={{ maxWidth: 100 }}>
                {/* <div style={{width:"30%",boxShadow:"1px 1px 2px #0000",margin:"5px",float:"left"}} key={ele.id}> */}
                <CardMedia
                  component="img"
                  alt="green iguana"
                  height="150"
                  image={ele.image}
                />
                {/* <img src={ele.image} style={{width:"100%"}}/> */}
                <p>
                  <b> {ele.title} </b>
                </p>
                <p>
                  <b>$ {ele.price}</b>
                </p>
                {/* <p> mecallapi </p> */}
                <hr />
                {/* </div> */}
              </Card>
            );
          })}
        </Grid>
      </div>
    </>
  );
}
