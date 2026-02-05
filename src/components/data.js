import { useEffect, useState } from "react";
import "./data.css";

function Data() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    var requestOptions = {
      method: "GET",
      redirect: "follow",
    };

    fetch("https://www.mecallapi.com/api/users", requestOptions)
      .then((response) => response.text())
      .then((result) => {
        console.log(result);
        setUsers(JSON.parse(result));
      });
  },[users.id]);

  return (
    <div className="Data">
      <section>
        <h2>Usernames & Pass</h2>
        Default Password = <b>mecallapi</b>
        <hr/>
        {users.map((ele) => {
          return (
            <div key={ele.id}>
              <p ><b> {ele.username} </b></p>
              {/* <p> mecallapi </p> */}
              <hr/>
            </div>
          );
        })}
      </section>
    </div>
  );
}

export default Data;
