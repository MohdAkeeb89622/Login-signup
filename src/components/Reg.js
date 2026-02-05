import React, { useEffect, useState } from "react";
import Avatar from "@material-ui/core/Avatar";
import Button from "@material-ui/core/Button";
import CssBaseline from "@material-ui/core/CssBaseline";
import TextField from "@material-ui/core/TextField";
import Paper from "@material-ui/core/Paper";
import Grid from "@material-ui/core/Grid";
import LockOutlinedIcon from "@material-ui/icons/LockOutlined";
import Typography from "@material-ui/core/Typography";
import { makeStyles } from "@material-ui/core/styles";
import PersonIcon from "@material-ui/icons/Person";
import swal from "sweetalert";
const useStyles = makeStyles((theme) => ({
  root: {
    height: "100vh",
  },
  image: {
    backgroundImage: "url(https://source.unsplash.com/random)",
    backgroundSize: "cover",
  },
  paper: {
    margin: theme.spacing(7, 5),
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  avatar: {
    margin: theme.spacing(1),
    backgroundColor: theme.palette.primary.main,
  },
  form: {
    width: "100%",
    marginTop: theme.spacing(1),
  },
  submit: {
    margin: theme.spacing(3, 0, 2),
  },
}));

function Reg() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPass] = useState("");
  const [fname, setFname] = useState("");
  const [lname, setLname] = useState("");
  let [avatar, setAva] = useState("");
  const classes = useStyles();
  avatar =
    "https://images.unsplash.com/photo-1529665253569-6d01c0eaf7b6?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8M3x8cHJvZmlsZXxlbnwwfHwwfHw%3D&w=1000&q=80";
  function saveData() {
    let data = { username, email, password, fname, lname, avatar };
    // console.warn(data);
    fetch("https://www.mecallapi.com/api/users/create", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }).then((resp) => {
      resp.json().then((result) => {
        console.warn("result", result);
      });
    });
    if (data) {
      swal("Registration Sucessfull", "success", {
        buttons: false,
        timer: 2000,
      });
    } else {
      swal("Registration Failed", "error");
    }
  }

  return (
    <Grid item xs={12} md={3} component={Paper} elevation={6} square>
      <div className={classes.paper}>
        <Avatar className={classes.avatar}>
          <PersonIcon />
        </Avatar>
        <Typography component="h1" variant="h5">
          Create Account
        </Typography>
        <label htmlFor="">First Name</label>
        <input
          className="MuiOutlinedInput-input"
          type="text"
          name="fname"
          value={fname}
          onChange={(e) => {
            setFname(e.target.value);
          }}
        />{" "}
        <br />
        <label htmlFor="">Last Name</label> <br />{" "}
        <input
          className="MuiOutlinedInput-input"
          type="text"
          name="lname"
          value={lname}
          onChange={(e) => {
            setLname(e.target.value);
          }}
        />{" "}
        <br />
        <label htmlFor="">Username</label>
        <br />{" "}
        <input
          className="MuiOutlinedInput-input"
          type="text"
          name="username"
          value={username}
          onChange={(e) => {
            setUsername(e.target.value);
          }}
        />{" "}
        <br />
        <label htmlFor="">Email</label> <br />{" "}
        <input
          className="MuiOutlinedInput-input"
          type="text"
          name="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
          }}
        />{" "}
        <br />
        <label htmlFor="">Password</label> <br />
        <input
          className="MuiOutlinedInput-input"
          type="password"
          name="passwords"
          value={password}
          onChange={(e) => {
            setPass(e.target.value);
          }}
        />{" "}
        <br />
        <br />
        <input
          style={{ display: "none" }}
          className="MuiOutlinedInput-input"
          type="text"
          onChange={(e) => {
            setAva(e.target.value);
          }}
          name="avatar"
          value={avatar}
        />{" "}
        <br />
        <br />
        <button
          className="MuiButton-contained MuiButtonBase-root MuiButton-label MuiButton-root MuiButton-containedPrimary"
          type="button"
          onClick={saveData}
        >
          Save New User
        </button>
      </div>
    </Grid>
  );
}
export default Reg;
