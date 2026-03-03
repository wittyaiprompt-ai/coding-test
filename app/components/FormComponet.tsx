"use client";
import React, { useState } from "react";
import ShowFormData from "./ShowFormData";

const FormComponent = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [formData, setFormData] = useState({});
  const [commonError, setCommonError] = useState("");
  const handleClick = () => {
    if (!firstName || !lastName || !email) {
      setCommonError("Fields should not be empty");
      return;
    }
    setCommonError("");

    setFormData((prev) => [
      {
        ...prev,

        firstName: firstName,
        lastName: lastName,
        email: email,
        submissionCount: 1,
      },
      // need to add logic  for submission count
      // that would be achive by checking the storing state
      // if existed then count + 1
      //after that we will render the data in component

    ]);

  
  };

  console.log("formELment", formData)

  return (
    <>
      <div className=" flex flex-col gap-7 ">
        <input
          type="text"
          className="border p-1.5"
          placeholder="Enter Your First Name"
          defaultValue={firstName}
          onChange={(e) => setFirstName(e.target.value)}
        />
        <input
          type="text"
          className="border p-1.5"
          placeholder="Enter Your Last Name"
          defaultValue={lastName}
          onChange={(e) => setLastName(e.target.value)}
        />
        <input
          type="email"
          className="border p-1.5"
          placeholder="Enter Your Email"
          defaultValue={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {commonError && <p className="italic text-red-300">{commonError}</p>}
        <button
          className="bg-black cursor-pointer text-[white]"
          onClick={handleClick}
        >
          Submit
        </button>
      </div>

      <div>
        <ShowFormData data={formData} />
      </div>
    </>
  );
};

export default FormComponent;
