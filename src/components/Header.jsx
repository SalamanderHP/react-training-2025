import { useEffect, useState } from "react";

function Header(props) {
  const [userList, setUserList] = useState([]);

  useEffect(() => () => {
    // console.log("Header is rendered");
    // APICall
    let res = [{name: "a", address: "b"}];
    setUserList(res);
  }, []);

  const changeProps = () => {
    props.name = "Updated";
  }

  return (
    <header>
      my header, username: {props.name}, new age: {props.number}
      <button onClick={changeProps}>Change name</button>
    </header>
  )
}

export default Header;
