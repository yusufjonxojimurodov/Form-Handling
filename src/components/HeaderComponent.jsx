import React from "react";
import { Button } from "antd";

const HeaderComponent = ({ onOpen }) => {
  return (
    <>
      <div className="container flex justify-start items-start flex-col gap-4">
        <h2 className="text-4xl text-black font-bold">My Books</h2>
        <Button type="primary" size="large" onClick={onOpen}>
          Add book
        </Button>
      </div>
    </>
  );
};

export default HeaderComponent;
